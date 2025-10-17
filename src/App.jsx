import './App.css'
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from './theme';
import Routes from './route/Routes'

function App() {
  console.log(import.meta.env);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes/>
    </ThemeProvider>
  )
}

export default App
