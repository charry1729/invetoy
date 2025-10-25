import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Card,
  CardContent,
  CardActions,
  Box,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { Plus, MoreVertical, Edit, Trash2, QrCode, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBusiness } from '../contexts/BusinessContext';
import { businessAPI, CreateBusinessData } from '../api/business';
import Layout from '../components/Layout';

const BusinessPage: React.FC = () => {
  const navigate = useNavigate();
  const { businesses, refreshBusinesses, loading } = useBusiness();
  const [open, setOpen] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<any>(null);
  const [formData, setFormData] = useState<CreateBusinessData>({
    name: '',
    description: '',
    type: 'RESTAURANT',
    address: '',
    phone: '',
    email: '',
  });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<any>(null);

  useEffect(() => {
    refreshBusinesses();
  }, []);

  const handleOpen = () => {
    setFormData({
      name: '',
      description: '',
      type: 'RESTAURANT',
      address: '',
      phone: '',
      email: '',
    });
    setEditingBusiness(null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingBusiness(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.name === 'type' ? e.target.value as any : e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBusiness) {
        await businessAPI.updateBusiness(editingBusiness.id, formData);
      } else {
        await businessAPI.createBusiness(formData);
      }
      await refreshBusinesses();
      handleClose();
    } catch (error) {
      console.error('Error saving business:', error);
    }
  };

  const handleEdit = (business: any) => {
    setFormData({
      name: business.name,
      description: business.description || '',
      type: business.type,
      address: business.address || '',
      phone: business.phone || '',
      email: business.email || '',
    });
    setEditingBusiness(business);
    setOpen(true);
    setAnchorEl(null);
  };

  const handleDelete = async (business: any) => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      try {
        await businessAPI.deleteBusiness(business.id);
        await refreshBusinesses();
      } catch (error) {
        console.error('Error deleting business:', error);
      }
    }
    setAnchorEl(null);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, business: any) => {
    setAnchorEl(event.currentTarget);
    setSelectedBusiness(business);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedBusiness(null);
  };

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
        return <QrCode size={24} />;
      default:
        return <Package size={24} />;
    }
  };

  return (
    <Layout>
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4">Businesses</Typography>
          <Button
            variant="contained"
            startIcon={<Plus />}
            onClick={handleOpen}
          >
            Add Business
          </Button>
        </Box>

        <Grid container spacing={3}>
          {businesses.map((business) => (
            <Grid item xs={12} sm={6} md={4} key={business.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box display="flex" alignItems="center">
                      {getBusinessTypeIcon(business.type)}
                      <Typography variant="h6" component="h2" sx={{ ml: 1 }}>
                        {business.name}
                      </Typography>
                    </Box>
                    <IconButton
                      onClick={(e) => handleMenuClick(e, business)}
                      size="small"
                    >
                      <MoreVertical />
                    </IconButton>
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
                  {(business.type === 'RESTAURANT' || business.type === 'BOTH') && (
                    <Button
                      size="small"
                      onClick={() => navigate(`/businesses/${business.id}/qr-menus`)}
                    >
                      QR Menus
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={() => handleEdit(selectedBusiness)}>
            <ListItemIcon>
              <Edit size={20} />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleDelete(selectedBusiness)}>
            <ListItemIcon>
              <Trash2 size={20} />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        </Menu>

        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>
            {editingBusiness ? 'Edit Business' : 'Add New Business'}
          </DialogTitle>
          <form onSubmit={handleSubmit}>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Business Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    multiline
                    rows={3}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Business Type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    SelectProps={{ native: true }}
                  >
                    <option value="RESTAURANT">Restaurant</option>
                    <option value="KIRANA">Kirana Store</option>
                    <option value="BOTH">Both</option>
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    multiline
                    rows={2}
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button type="submit" variant="contained">
                {editingBusiness ? 'Update' : 'Create'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Container>
    </Layout>
  );
};

export default BusinessPage;
