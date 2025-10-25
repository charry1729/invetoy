import React, { useState, useRef } from 'react';
import {
  Box,
  Button,
  IconButton,
  Typography,
  Paper,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Camera, Upload, Delete, Image as ImageIcon } from 'lucide-react';
import { uploadImage } from '../api/image';

interface ImageUploadProps {
  value?: string;
  onChange: (imageUrl: string | null) => void;
  disabled?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ value, onChange, disabled = false }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError('Please select a valid image file (JPG, PNG, GIF, or WebP)');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setError(null);
    setUploading(true);

    try {
      const imageUrl = await uploadImage(file);
      onChange(imageUrl);
    } catch (err) {
      setError('Failed to upload image. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleCameraClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleRemoveImage = () => {
    onChange(null);
    setError(null);
  };

  return (
    <Box>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*"
        capture="environment"
        style={{ display: 'none' }}
        disabled={disabled || uploading}
      />
      
      {value ? (
        <Paper
          elevation={2}
          sx={{
            p: 2,
            textAlign: 'center',
            position: 'relative',
            maxWidth: 300,
            mx: 'auto',
          }}
        >
          <img
            src={`http://localhost:8000${value}`}
            alt="Product"
            style={{
              width: '100%',
              maxHeight: 200,
              objectFit: 'cover',
              borderRadius: 8,
            }}
          />
          <Box sx={{ mt: 1, display: 'flex', gap: 1, justifyContent: 'center' }}>
            <Button
              size="small"
              startIcon={<Camera />}
              onClick={handleCameraClick}
              disabled={disabled || uploading}
            >
              Change
            </Button>
            <Button
              size="small"
              color="error"
              startIcon={<Delete />}
              onClick={handleRemoveImage}
              disabled={disabled || uploading}
            >
              Remove
            </Button>
          </Box>
        </Paper>
      ) : (
        <Paper
          elevation={2}
          sx={{
            p: 3,
            textAlign: 'center',
            border: '2px dashed #ccc',
            borderRadius: 2,
            cursor: disabled || uploading ? 'not-allowed' : 'pointer',
            opacity: disabled || uploading ? 0.6 : 1,
            maxWidth: 300,
            mx: 'auto',
          }}
          onClick={handleCameraClick}
        >
          {uploading ? (
            <CircularProgress size={40} />
          ) : (
            <>
              <Camera size={40} color="#666" />
              <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                Take Photo or Upload Image
              </Typography>
              <Typography variant="caption" color="textSecondary">
                JPG, PNG, GIF, WebP (max 5MB)
              </Typography>
            </>
          )}
        </Paper>
      )}

      {error && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {error}
        </Alert>
      )}
    </Box>
  );
};

export default ImageUpload;
