import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import AppBar from '@mui/material/AppBar';
import CarList from './CarList';

function App() {
  return (
    <Container maxWidth="lg">
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            My Todos
          </Typography>
        </Toolbar>
      </AppBar>

      <CarList />
      <CssBaseline />
    </Container>
  )
}

export default App
