import React, { useState, useEffect } from 'react';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import VendorCardMUI from '../components/VendorCardMUI';
import { apiClient } from '../services/api';
import '../styles/Home.css';

function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get('/vendors');
        setVendors(res.data.data || []);
      } catch (err) {
        console.error('Error fetching vendors:', err);
        setVendors([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  return (
    <div className="vendors-page">
      <HeaderMUI />
      <section className="featured-vendors">
        <div className="container">
          <div className="section-header">
            <h2>Vendors</h2>
            <p>Browse our verified campus vendors</p>
          </div>

          {loading ? (
            <div className="loading">Loading vendors...</div>
          ) : vendors.length === 0 ? (
            <div className="no-results">No vendors found</div>
          ) : (
            <div className="vendors-grid">
              {vendors.map(v => (
                <VendorCardMUI key={v.id} vendor={v} itemCount={0} />
              ))}
            </div>
          )}
        </div>
      </section>
      <FooterMUI />
    </div>
  );
}

export default VendorsPage;
