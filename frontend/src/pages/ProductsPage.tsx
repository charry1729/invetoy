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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { Plus, MoreVertical, Edit, Trash2, Package, AlertTriangle } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBusiness } from '../contexts/BusinessContext';
import { productAPI, Product, CreateProductData } from '../api/product';
import Layout from '../components/Layout';
import ImageUpload from '../components/ImageUpload';

const ProductsPage: React.FC = () => {
  const { businessId } = useParams<{ businessId: string }>();
  const navigate = useNavigate();
  const { businesses } = useBusiness();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [formData, setFormData] = useState<CreateProductData>({
    name: '',
    description: '',
    price: 0,
    cost_price: 0,
    category: 'OTHER',
    unit: 'PIECE',
    stock_quantity: 0,
    min_stock_level: 0,
    image_url: '',
  });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const currentBusiness = businesses.find(b => b.id === businessId);

  useEffect(() => {
    if (businessId) {
      loadProducts();
    }
  }, [businessId]);

  const loadProducts = async () => {
    if (!businessId) return;
    setLoading(true);
    try {
      const data = await productAPI.getProducts(businessId);
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setFormData({
      name: '',
      description: '',
      price: 0,
      cost_price: 0,
      category: 'OTHER',
      unit: 'PIECE',
      stock_quantity: 0,
      min_stock_level: 0,
      image_url: '',
    });
    setEditingProduct(null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingProduct(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' || name === 'cost_price' || name === 'stock_quantity' || name === 'min_stock_level'
        ? parseFloat(value) || 0
        : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessId) return;
    
    try {
      if (editingProduct) {
        await productAPI.updateProduct(editingProduct.id, formData);
      } else {
        await productAPI.createProduct(businessId, formData);
      }
      await loadProducts();
      handleClose();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price,
      cost_price: product.cost_price || 0,
      category: product.category,
      unit: product.unit,
      stock_quantity: product.stock_quantity,
      min_stock_level: product.min_stock_level,
      image_url: product.image_url || '',
    });
    setEditingProduct(product);
    setOpen(true);
    setAnchorEl(null);
  };

  const handleDelete = async (product: Product) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.deleteProduct(product.id);
        await loadProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
    setAnchorEl(null);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, product: Product) => {
    setAnchorEl(event.currentTarget);
    setSelectedProduct(product);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedProduct(null);
  };

  const isLowStock = (product: Product) => {
    return product.stock_quantity <= product.min_stock_level;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'FOOD':
        return 'primary';
      case 'BEVERAGE':
        return 'secondary';
      case 'GROCERY':
        return 'success';
      case 'HOUSEHOLD':
        return 'warning';
      default:
        return 'default';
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
            <Typography variant="h4">Products</Typography>
            <Typography variant="body1" color="textSecondary">
              {currentBusiness.name} - Manage your inventory
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Plus />}
            onClick={handleOpen}
          >
            Add Product
          </Button>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={2}>
                      {product.image_url && (
                        <img
                          src={`http://localhost:8000${product.image_url}`}
                          alt={product.name}
                          style={{
                            width: 50,
                            height: 50,
                            objectFit: 'cover',
                            borderRadius: 8,
                          }}
                        />
                      )}
                      <Box>
                        <Typography variant="subtitle2">{product.name}</Typography>
                        <Typography variant="body2" color="textSecondary">
                          {product.description || 'No description'}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.category}
                      color={getCategoryColor(product.category) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>₹{product.price}</TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <Typography variant="body2">
                        {product.stock_quantity} {product.unit}
                      </Typography>
                      {isLowStock(product) && (
                        <AlertTriangle size={16} color="orange" style={{ marginLeft: 8 }} />
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.is_available ? 'Available' : 'Unavailable'}
                      color={product.is_available ? 'success' : 'error'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      onClick={(e) => handleMenuClick(e, product)}
                      size="small"
                    >
                      <MoreVertical />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {products.length === 0 && !loading && (
          <Box textAlign="center" mt={4}>
            <Package size={48} color="#ccc" />
            <Typography variant="h6" color="textSecondary" gutterBottom>
              No products found
            </Typography>
            <Button
              variant="contained"
              onClick={handleOpen}
              startIcon={<Plus />}
            >
              Add Your First Product
            </Button>
          </Box>
        )}

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={() => handleEdit(selectedProduct)}>
            <ListItemIcon>
              <Edit size={20} />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleDelete(selectedProduct)}>
            <ListItemIcon>
              <Trash2 size={20} />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        </Menu>

        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </DialogTitle>
          <form onSubmit={handleSubmit}>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Product Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" gutterBottom>
                    Product Image
                  </Typography>
                  <ImageUpload
                    value={formData.image_url}
                    onChange={(imageUrl) => setFormData({ ...formData, image_url: imageUrl || undefined })}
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
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Price"
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Cost Price"
                    name="cost_price"
                    type="number"
                    value={formData.cost_price}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    select
                    label="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    SelectProps={{ native: true }}
                  >
                    <option value="FOOD">Food</option>
                    <option value="BEVERAGE">Beverage</option>
                    <option value="GROCERY">Grocery</option>
                    <option value="HOUSEHOLD">Household</option>
                    <option value="OTHER">Other</option>
                  </TextField>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    select
                    label="Unit"
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    SelectProps={{ native: true }}
                  >
                    <option value="PIECE">Piece</option>
                    <option value="KG">Kilogram</option>
                    <option value="LITER">Liter</option>
                    <option value="GRAM">Gram</option>
                    <option value="ML">Milliliter</option>
                    <option value="PACKET">Packet</option>
                    <option value="BOX">Box</option>
                  </TextField>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Stock Quantity"
                    name="stock_quantity"
                    type="number"
                    value={formData.stock_quantity}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label="Min Stock Level"
                    name="min_stock_level"
                    type="number"
                    value={formData.min_stock_level}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Image URL"
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleChange}
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button type="submit" variant="contained">
                {editingProduct ? 'Update' : 'Create'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Container>
    </Layout>
  );
};

export default ProductsPage;
