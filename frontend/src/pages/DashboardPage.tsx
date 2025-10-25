import React, { useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Chip,
} from '@mui/material';
import { Building2, QrCode, Package, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBusiness } from '../contexts/BusinessContext';
import Layout from '../components/Layout';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { businesses, selectedBusiness, refreshBusinesses, loading } = useBusiness();

  useEffect(() => {
    refreshBusinesses();
  }, []);

  const getBusinessTypeColor = (type: string) => {
    switch (type) {
      case 'RESTAURANT':
        return 'primary';
      case 'KIRANA':
        return 'secondary';
      case 'BOTH':
        return 'success';
      default:
        return 'default';
    }
  };

  const getBusinessTypeIcon = (type: string) => {
    switch (type) {
      case 'RESTAURANT':
        return <QrCode size={24} />;
      case 'KIRANA':
        return <Package size={24} />;
      case 'BOTH':
        return <TrendingUp size={24} />;
      default:
        return <Building2 size={24} />;
    }
  };

  if (loading) {
    return (
      <Layout>
        <Container maxWidth="lg">
          <Typography variant="h4" gutterBottom>
            Loading...
          </Typography>
        </Container>
      </Layout>
    );
  }

  return (
    <Layout>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary" paragraph>
          Welcome to Clausa Business Suite. Manage your restaurants and kirana stores from one place.
        </Typography>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {businesses.map((business) => (
            <Grid item xs={12} sm={6} md={4} key={business.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display="flex" alignItems="center" mb={2}>
                    {getBusinessTypeIcon(business.type)}
                    <Typography variant="h6" component="h2" sx={{ ml: 1 }}>
                      {business.name}
                    </Typography>
                  </Box>
                  <Typography color="textSecondary" gutterBottom>
                    {business.description || 'No description available'}
                  </Typography>
                  <Box display="flex" gap={1} mb={2}>
                    <Chip
                      label={business.type}
                      color={getBusinessTypeColor(business.type) as any}
                      size="small"
                    />
                    <Chip
                      label={business.subscription_tier}
                      variant="outlined"
                      size="small"
                    />
                  </Box>
                  <Typography variant="body2" color="textSecondary">
                    {business.address || 'No address provided'}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    onClick={() => navigate(`/businesses/${business.id}/products`)}
                  >
                    Manage Products
                  </Button>
                  {business.type === 'RESTAURANT' || business.type === 'BOTH' ? (
                    <Button
                      size="small"
                      onClick={() => navigate(`/businesses/${business.id}/qr-menus`)}
                    >
                      QR Menus
                    </Button>
                  ) : null}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {businesses.length === 0 && (
          <Box textAlign="center" mt={4}>
            <Typography variant="h6" color="textSecondary" gutterBottom>
              No businesses found
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate('/businesses')}
              startIcon={<Building2 />}
            >
              Create Your First Business
            </Button>
          </Box>
        )}
      </Container>
    </Layout>
  );
};

export default DashboardPage;
