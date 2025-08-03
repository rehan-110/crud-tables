import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Button, Typography } from '@mui/material';
import EmployeeTable from '../components/EmployeeTable';
import axios from 'axios';

const API = 'http://localhost:3000/employees';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected]   = useState([]);
  const navigate = useNavigate();

  const load = () => axios.get(API).then(res => setEmployees(res.data));
  useEffect(() => { load(); }, []);

  const handleDeleteMany = () => {
    Promise.all(selected.map(id => axios.delete(`${API}/${id}`))).finally(() => {
      setSelected([]);
      load();
    });
  };

  return (
    <Container >
      <Box  sx={{backgroundColor: 'navy',padding:'20px',borderRadius:'5px'}} display="flex" justifyContent="space-between" alignItems="center" my={2}>
        <Typography color='white' variant="h5" fontWeight={600}>Manage Employees</Typography>
        <Box>
          <Button
            variant="contained"
            color="error"
            disabled={!selected.length}
            onClick={handleDeleteMany}
            sx={{ mr: 2 }}
          >
            - Delete
          </Button>
          <Button
            variant="contained"
            color="success"
            onClick={() => navigate('/add')}
          >
            + Add new Employee
          </Button>
        </Box>
      </Box>

      <EmployeeTable
        data={employees}
        selected={selected}
        setSelected={setSelected}
        refresh={load}
      />
    </Container>
  );
}