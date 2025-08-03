import { useEffect, useState } from 'react';
import { Container, Box, TextField, Button } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const API = 'http://localhost:3000/employees';

export default function EditEmployee() {
  const { id } = useParams();
  const [form, setForm] = useState({ name: '', address: '', phone: '' });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API}/${id}`).then(res => setForm(res.data));
  }, [id]);

  const submit = () => {
    axios.put(`${API}/${id}`, form).then(() => navigate('/'));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <h2>Edit Employee</h2>
      <TextField label="Name"    fullWidth margin="normal" value={form.name}    onChange={e => setForm({ ...form, name: e.target.value })} />
      <TextField label="Email"    fullWidth margin="normal" value={form.email}    onChange={e => setForm({ ...form, email: e.target.value })} />

        
      <TextField label="Address" fullWidth margin="normal" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
      <TextField label="Phone"   fullWidth margin="normal" value={form.phone}   onChange={e => setForm({ ...form, phone: e.target.value })} />
      <Box mt={2} display="flex" justifyContent="space-between">
        <Button variant="contained" color="success" onClick={submit}>Update</Button>
        <Button variant="outlined" onClick={() => navigate('/')}>Cancel</Button>
      </Box>
    </Container>
  );
}