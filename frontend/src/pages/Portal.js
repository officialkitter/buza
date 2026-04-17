import React, { useState } from 'react';
import { Box, Container, Tabs, Tab } from '@mui/material';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import AdminDashboard from './AdminDashboard';
import ProviderPortal from './ProviderPortal';
import ContentManagementPortal from './ContentManagementPortal';

function Portal() {
  const [tab, setTab] = useState(0);
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <HeaderMUI />
      <Box component="main" sx={{ flex: 1, py: 4 }}>
        <Container maxWidth="xl">
          <Tabs
            value={tab}
            onChange={(e, v) => setTab(v)}
            sx={{ mb: 3, borderBottom: '1px solid rgba(0,0,0,0.06)' }}
          >
            <Tab label="Dashboard" />
            <Tab label="Provider Portal" />
            <Tab label="Content Management" />
          </Tabs>

          <Box sx={{ mt: 2 }}>
            {tab === 0 && <AdminDashboard />}
            {tab === 1 && <ProviderPortal />}
            {tab === 2 && <ContentManagementPortal />}
          </Box>
        </Container>
      </Box>
      <FooterMUI />
    </Box>
  );
}

export default Portal;
