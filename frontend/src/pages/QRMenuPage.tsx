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
  MenuItem as MuiMenuItem,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  Divider,
} from '@mui/material';
import { Plus, MoreVertical, Edit, Trash2, QrCode as QrCodeIcon, Download, ChevronDown, Utensils } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBusiness } from '../contexts/BusinessContext';
import { qrMenuAPI, QRMenu, MenuSection, MenuItem, CreateQRMenuData, CreateMenuSectionData, CreateMenuItemData } from '../api/qrmenu';
import Layout from '../components/Layout';
import QRCode from 'qrcode.react';

const QRMenuPage: React.FC = () => {
  const { businessId } = useParams<{ businessId: string }>();
  const navigate = useNavigate();
  const { businesses } = useBusiness();
  const [qrMenus, setQrMenus] = useState<QRMenu[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState<any>(null);
  const [formData, setFormData] = useState<CreateQRMenuData>({
    name: '',
    description: '',
  });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedMenu, setSelectedMenu] = useState<QRMenu | null>(null);
  const [tabValue, setTabValue] = useState(0);

  const currentBusiness = businesses.find(b => b.id === businessId);

  useEffect(() => {
    if (businessId) {
      loadQRMenus();
    }
  }, [businessId]);

  const loadQRMenus = async () => {
    if (!businessId) return;
    setLoading(true);
    try {
      const menus = await qrMenuAPI.getQRMenus(businessId);
      setQrMenus(menus);
    } catch (error) {
      console.error('Error loading QR menus:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setEditingMenu(null);
    setFormData({ name: '', description: '' });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingMenu(null);
    setFormData({ name: '', description: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessId) return;

    try {
      if (editingMenu) {
        await qrMenuAPI.updateQRMenu(editingMenu.id, formData);
      } else {
        await qrMenuAPI.createQRMenu(businessId, formData);
      }
      await loadQRMenus();
      handleClose();
    } catch (error) {
      console.error('Error saving QR menu:', error);
    }
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, menu: QRMenu) => {
    setAnchorEl(event.currentTarget);
    setSelectedMenu(menu);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedMenu(null);
  };

  const handleEdit = (menu: QRMenu) => {
    setEditingMenu(menu);
    setFormData({
      name: menu.name,
      description: menu.description || '',
    });
    setOpen(true);
    handleMenuClose();
  };

  const handleDelete = async (menu: QRMenu) => {
    if (window.confirm('Are you sure you want to delete this QR menu?')) {
      try {
        await qrMenuAPI.deleteQRMenu(menu.id);
        await loadQRMenus();
      } catch (error) {
        console.error('Error deleting QR menu:', error);
      }
    }
    handleMenuClose();
  };

  const handleViewMenu = (menu: QRMenu) => {
    setSelectedMenu(menu);
    setTabValue(0);
    handleMenuClose();
  };

  const generateQRCode = (menuId: string) => {
    const menuUrl = `${window.location.origin}/menu/${menuId}`;
    return menuUrl;
  };

  const downloadQRCode = (menuId: string) => {
    const canvas = document.getElementById(`qrcode-${menuId}`) as HTMLCanvasElement;
    if (canvas) {
      const link = document.createElement('a');
      link.download = `qr-menu-${menuId}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  if (!currentBusiness) {
    return (
      <Layout>
        <Container maxWidth="lg">
          <Typography variant="h4">Business not found</Typography>
        </Container>
      </Layout>
    );
  }

  return (
    <Layout>
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Typography variant="h4">QR Menus</Typography>
            <Typography variant="body1" color="textSecondary">
              {currentBusiness.name} - Create digital menus for your customers
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Plus />}
            onClick={handleOpen}
          >
            Create QR Menu
          </Button>
        </Box>

        <Grid container spacing={3}>
          {qrMenus.map((menu) => (
            <Grid item xs={12} md={6} lg={4} key={menu.id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {menu.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        {menu.description || 'No description'}
                      </Typography>
                      <Chip
                        label={menu.status}
                        color={menu.status === 'ACTIVE' ? 'success' : 'default'}
                        size="small"
                      />
                    </Box>
                    <IconButton
                      onClick={(e) => handleMenuClick(e, menu)}
                      size="small"
                    >
                      <MoreVertical />
                    </IconButton>
                  </Box>
                  
                  <Box textAlign="center" mt={2}>
                    <QRCode
                      id={`qrcode-${menu.id}`}
                      value={generateQRCode(menu.id)}
                      size={120}
                      level="M"
                    />
                    <Typography variant="caption" display="block" mt={1}>
                      Scan to view menu
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    startIcon={<QrCodeIcon />}
                    onClick={() => handleViewMenu(menu)}
                  >
                    View Menu
                  </Button>
                  <Button
                    size="small"
                    startIcon={<Download />}
                    onClick={() => downloadQRCode(menu.id)}
                  >
                    Download QR
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {qrMenus.length === 0 && !loading && (
          <Box textAlign="center" mt={4}>
            <Utensils size={48} color="#ccc" />
            <Typography variant="h6" color="textSecondary" gutterBottom>
              No QR menus found
            </Typography>
            <Button
              variant="contained"
              onClick={handleOpen}
              startIcon={<Plus />}
            >
              Create Your First QR Menu
            </Button>
          </Box>
        )}

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MuiMenuItem onClick={() => handleEdit(selectedMenu!)}>
            <ListItemIcon>
              <Edit size={20} />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MuiMenuItem>
          <MuiMenuItem onClick={() => handleViewMenu(selectedMenu!)}>
            <ListItemIcon>
              <QrCodeIcon size={20} />
            </ListItemIcon>
            <ListItemText>View Menu</ListItemText>
          </MuiMenuItem>
          <MuiMenuItem onClick={() => handleDelete(selectedMenu!)}>
            <ListItemIcon>
              <Trash2 size={20} />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MuiMenuItem>
        </Menu>

        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>
            {editingMenu ? 'Edit QR Menu' : 'Create New QR Menu'}
          </DialogTitle>
          <form onSubmit={handleSubmit}>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Menu Name"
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
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button type="submit" variant="contained">
                {editingMenu ? 'Update' : 'Create'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>

        {/* Menu Viewer Dialog */}
        <Dialog 
          open={Boolean(selectedMenu)} 
          onClose={() => setSelectedMenu(null)} 
          maxWidth="md" 
          fullWidth
        >
          {selectedMenu && (
            <>
              <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6">{selectedMenu.name}</Typography>
                  <Box>
                    <QRCode
                      value={generateQRCode(selectedMenu.id)}
                      size={80}
                      level="M"
                    />
                  </Box>
                </Box>
              </DialogTitle>
              <DialogContent>
                <Typography variant="body2" color="textSecondary" gutterBottom>
                  {selectedMenu.description}
                </Typography>
                <Divider sx={{ my: 2 }} />
                
                {selectedMenu.sections && selectedMenu.sections.length > 0 ? (
                  selectedMenu.sections.map((section) => (
                    <Accordion key={section.id} defaultExpanded>
                      <AccordionSummary expandIcon={<ChevronDown />}>
                        <Typography variant="h6">{section.name}</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        {section.description && (
                          <Typography variant="body2" color="textSecondary" gutterBottom>
                            {section.description}
                          </Typography>
                        )}
                        <List>
                          {section.items.map((item) => (
                            <ListItem key={item.id} divider>
                              <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
                                <Box>
                                  <Typography variant="subtitle1">{item.name}</Typography>
                                  {item.description && (
                                    <Typography variant="body2" color="textSecondary">
                                      {item.description}
                                    </Typography>
                                  )}
                                </Box>
                                <Typography variant="h6" color="primary">
                                  ₹{item.price}
                                </Typography>
                              </Box>
                            </ListItem>
                          ))}
                        </List>
                      </AccordionDetails>
                    </Accordion>
                  ))
                ) : (
                  <Box textAlign="center" py={4}>
                    <Typography variant="body1" color="textSecondary">
                      No sections or items added yet
                    </Typography>
                  </Box>
                )}
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setSelectedMenu(null)}>Close</Button>
                <Button 
                  variant="contained" 
                  startIcon={<Download />}
                  onClick={() => downloadQRCode(selectedMenu.id)}
                >
                  Download QR Code
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </Layout>
  );
};

export default QRMenuPage;