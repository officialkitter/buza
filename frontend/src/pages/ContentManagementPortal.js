import React, { useEffect, useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Stack, Grid, Avatar, Select, MenuItem, FormControl, InputLabel, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TablePagination } from '@mui/material';
import { Edit as EditIcon, Download as DownloadIcon } from '@mui/icons-material';
import { apiClient } from '../services/api';

export default function ContentManagementPortal(){
  const [hero, setHero] = useState({ title: '', subtitle: '', cta_text: '' });
  const [media, setMedia] = useState([]);

  useEffect(()=>{
    const fetch = async ()=>{
      try{
        const h = await apiClient.get('/content/hero').catch(()=>null);
        const m = await apiClient.get('/content/media').catch(()=>null);
        const usersRes = await apiClient.get('/auth/users').catch(()=>null);
        const auditsRes = await apiClient.get('/auth/role-changes').catch(()=>null);
        if (h?.data?.data) setHero(h.data.data);
        if (m?.data?.data) setMedia(m.data.data || []);
        if (usersRes?.data?.data) setUsers(usersRes.data.data || []);
        if (auditsRes?.data?.data) setAudits(auditsRes.data.data || []);
      }catch(e){ console.error(e); }
    };
    fetch();
  },[]);

  const saveHero = async ()=>{
    try{
      await apiClient.put('/content/hero', hero);
      alert('Hero updated');
    }catch(e){ console.error(e); alert('Failed'); }
  };

  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmUser, setConfirmUser] = useState(null);
  const [audits, setAudits] = useState([]);
  const [exporting, setExporting] = useState(false);

  const saveUserRole = async (userId, role) => {
    try{
      await apiClient.put(`/auth/users/${userId}/role`, { role });
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u));
      setEditingUser(null);
      // add audit locally
      const user = users.find(u => u.id === userId);
      let userLabel = 'Unknown User';
      if (user) {
        const name = `${user.first_name || ''} ${user.last_name || ''}`.trim();
        userLabel = name || user.email || user.phone_number || 'Unknown User';
      }
      const entry = { id: Date.now(), user: userLabel, from: (user && user.role) ? user.role : 'user', to: role, at: new Date().toISOString() };
      setAudits(prev => [entry, ...prev].slice(0, 50));
      setConfirmUser(null);
      alert('Role updated');
    }catch(e){ console.error(e); alert('Failed to update role'); }
  };

  const downloadRoleChangesCsv = async () => {
    try {
      setExporting(true);
      const resp = await apiClient.get('/auth/role-changes/export', { responseType: 'blob' });
      const blob = new Blob([resp.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'role_changes.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Export failed', e);
      alert('Export failed');
    } finally {
      setExporting(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight:800, mb:2 }}>Content Management</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb:2 }}>Hero Content</Typography>
              <Stack spacing={2}>
                <TextField label="Title" value={hero.title||''} onChange={(e)=>setHero({...hero, title:e.target.value})} size="small" />
                <TextField label="Subtitle" value={hero.subtitle||''} onChange={(e)=>setHero({...hero, subtitle:e.target.value})} size="small" />
                <TextField label="CTA Text" value={hero.cta_text||''} onChange={(e)=>setHero({...hero, cta_text:e.target.value})} size="small" />
                <Button variant="contained" onClick={saveHero}>Save Hero</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb:2 }}>Media Library</Typography>
              <Grid container spacing={2}>
                {media.map(m=> (
                  <Grid item xs={6} sm={4} md={3} key={m.id}>
                    <Stack spacing={1} alignItems="center">
                      <Avatar src={m.file_path} variant="rounded" sx={{ width: '100%', height: 120 }} />
                      <Typography variant="caption">{m.alt_text}</Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box>
                  <Typography variant="h6">Role Management</Typography>
                  <Typography variant="caption" sx={{ color: '#666' }}>Admins can assign roles to users</Typography>
                </Box>
                <Box>
                  <Button startIcon={<DownloadIcon />} variant="outlined" size="small" onClick={downloadRoleChangesCsv} disabled={exporting} sx={{ mr: 1 }}>
                    {exporting ? 'Exporting…' : 'Export CSV'}
                  </Button>
                </Box>
              </Stack>

              <Box sx={{ mb: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField size="small" placeholder="Search users..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setPage(0); }} sx={{ width: 320 }} />
              </Box>

              <Grid container spacing={2}>
                {users.filter(u => {
                  const q = searchTerm.trim().toLowerCase();
                  if (!q) return true;
                  const full = `${u.first_name || ''} ${u.last_name || ''} ${u.email || ''} ${u.phone_number || ''}`.toLowerCase();
                  return full.includes(q);
                }).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map(u => (
                  <Grid item xs={12} sm={6} md={4} key={u.id}>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ p:1, border: '1px solid #eee', borderRadius: 1 }}>
                      <Avatar src={u.avatar || ''} />
                      <Box sx={{ flex: 1 }}>
                        <Typography sx={{ fontWeight: 700 }}>{u.first_name} {u.last_name}</Typography>
                        <Typography variant="caption" sx={{ color: '#666' }}>{u.email || u.phone_number}</Typography>
                      </Box>
                      <FormControl size="small" sx={{ minWidth: 130 }}>
                        <InputLabel>Role</InputLabel>
                        <Select
                          label="Role"
                          value={editingUser?.id === u.id ? editingUser.role : u.role || 'user'}
                          onChange={(e) => setEditingUser({ id: u.id, role: e.target.value })}
                        >
                          <MenuItem value="user">User</MenuItem>
                          <MenuItem value="provider">Provider</MenuItem>
                          <MenuItem value="admin">Admin</MenuItem>
                        </Select>
                      </FormControl>
                      <IconButton color="primary" onClick={() => { const roleToSave = (editingUser?.id === u.id ? editingUser.role : u.role); setConfirmUser({ id: u.id, name: `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.email || u.phone_number, oldRole: u.role || 'user', newRole: roleToSave }); setConfirmOpen(true); }}>
                        <EditIcon />
                      </IconButton>
                    </Stack>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <TablePagination
                  component="div"
                  count={users.filter(u => {
                    const q = searchTerm.trim().toLowerCase();
                    if (!q) return true;
                    const full = `${u.first_name || ''} ${u.last_name || ''} ${u.email || ''} ${u.phone_number || ''}`.toLowerCase();
                    return full.includes(q);
                  }).length}
                  page={page}
                  onPageChange={(e, p) => setPage(p)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
                  rowsPerPageOptions={[6, 12, 24]}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Recent Role Changes</Typography>
              <Stack spacing={1}>
                {audits.length === 0 ? (
                  <Typography variant="body2" sx={{ color: '#666' }}>No recent role changes</Typography>
                ) : (
                  audits.slice(0, 10).map(a => (
                    <Box key={a.id} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                      <Box>
                        <Typography sx={{ fontWeight: 700 }}>{a.user}</Typography>
                        <Typography variant="caption" sx={{ color: '#666' }}>{new Date(a.at).toLocaleString()}</Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>{a.from} → {a.to}</Typography>
                      </Box>
                    </Box>
                  ))
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
          <DialogTitle>Confirm Role Change</DialogTitle>
          <DialogContent>
            {confirmUser && (
              <Box>
                <Typography sx={{ mb: 1 }}>Change role for <strong>{confirmUser.name}</strong></Typography>
                <Typography variant="body2">From: <strong>{confirmUser.oldRole}</strong></Typography>
                <Typography variant="body2">To: <strong>{confirmUser.newRole}</strong></Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={() => { if (confirmUser) { saveUserRole(confirmUser.id, confirmUser.newRole); setConfirmOpen(false); } }}>Confirm</Button>
          </DialogActions>
        </Dialog>
      </Grid>
    </Box>
  );
}
