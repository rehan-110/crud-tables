import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Checkbox, IconButton
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = 'http://localhost:3000/employees';

export default function EmployeeTable({ data, selected, setSelected, refresh }) {
  const navigate = useNavigate();

  const handleSelectAll = e =>
    setSelected(e.target.checked ? data.map(d => d.id) : []);

  const handleSelect = id =>
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );

  const handleDelete = id =>
    axios.delete(`${API}/${id}`).finally(refresh);

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead sx={{ backgroundColor: 'black' }}>
          <TableRow>
            <TableCell sx={{ color: 'white', width: 50 }}>
              <Checkbox
                size="small"
                sx={{ color: 'white' }}
                checked={data.length > 0 && selected.length === data.length}
                onChange={handleSelectAll}
              />
            </TableCell>
            {['Name','Email', 'Address', 'Phone', 'Actions'].map(h => (
              <TableCell key={h} sx={{ color: 'white', fontWeight: 'bold' }}>
                {h}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody sx={{ backgroundColor: 'white' }}>
          {data.map(emp => (
            <TableRow key={emp.id}>
              <TableCell>
                <Checkbox
                  size="small"
                  checked={selected.includes(emp.id)}
                  onChange={() => handleSelect(emp.id)}
                />
              </TableCell>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.email}</TableCell>

              <TableCell>{emp.address}</TableCell>
              <TableCell>{emp.phone}</TableCell>
              <TableCell>
                <IconButton
                  color="warning"
                  onClick={() => navigate(`/edit/${emp.id}`)}
                >
                  <EditIcon />
                </IconButton>
                <IconButton color="error" onClick={() => handleDelete(emp.id)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}