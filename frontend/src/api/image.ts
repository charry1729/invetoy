import api from './client';

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/images/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data.image_url;
};

export const deleteImage = async (imageUrl: string): Promise<void> => {
  const filename = imageUrl.split('/').pop();
  if (filename) {
    await api.delete(`/images/${filename}`);
  }
};
