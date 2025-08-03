import { useState } from 'react';
import { Container, Box, TextField, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'http://localhost:3000/employees';

export default function AddEmployee() {
  const [form, setForm] = useState({ name: '',email: '', address: '', phone: '' });
  const navigate = useNavigate();

  const submit = () => {
    axios.post(API, form).then(() => navigate('/'));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <h2>Add New Employee</h2>
      <TextField label="Name"    fullWidth margin="normal" onChange={e => setForm({ ...form, name: e.target.value })} />
      <TextField label="Email"    fullWidth margin="normal" onChange={e => setForm({ ...form, email: e.target.value })} />

      <TextField label="Address" fullWidth margin="normal" onChange={e => setForm({ ...form, address: e.target.value })} />
      <TextField label="Phone"   fullWidth margin="normal" onChange={e => setForm({ ...form, phone: e.target.value })} />
      <Box mt={2} display="flex" justifyContent="space-between">
        <Button variant="contained" color="success" onClick={submit}>Save</Button>
        <Button variant="outlined" onClick={() => navigate('/')}>Cancel</Button>
      </Box>
    </Container>
  );
}