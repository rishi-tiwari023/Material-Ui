import React, { useState, useRef } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Chip,
  Avatar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Fab,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Paper,
  Stack,
  LinearProgress,
  Switch,
  FormControlLabel,
  Slider,
  Rating,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Menu,
  MenuItem,
  ListItemButton,
  useTheme,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Info as InfoIcon,
  ContactSupport as ContactIcon,
  Work as WorkIcon,
  Code as CodeIcon,
  Palette as DesignIcon,
  PhoneAndroid as MobileIcon,
  DataUsage as DataIcon,
  Favorite as FavoriteIcon,
  Share as ShareIcon,
  ExpandMore as ExpandMoreIcon,
  Close as CloseIcon,
  Send as SendIcon,
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Twitter as TwitterIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  ArrowUpward as ArrowUpwardIcon,
} from '@mui/icons-material';

function App() {
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [rating, setRating] = useState(4);
  const [sliderValue, setSliderValue] = useState(50);
  const [switchValue, setSwitchValue] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  // Refs for page sections
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToRef = (sectionRef) => {
    if (sectionRef && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (target) => {
    switch (target) {
      case 'home':
        scrollToRef(homeRef);
        break;
      case 'about':
        scrollToRef(aboutRef);
        break;
      case 'projects':
        scrollToRef(projectsRef);
        break;
      case 'contact':
        scrollToRef(contactRef);
        break;
      default:
        break;
    }
    setMobileOpen(false);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleContactOpen = () => {
    setContactOpen(true);
  };

  const handleContactClose = () => {
    setContactOpen(false);
  };

  const handleSubmit = () => {
    setSnackbarMessage('Message sent successfully!');
    setSnackbarOpen(true);
    setContactOpen(false);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const drawer = (
    <Box>
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          Portfolio
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {['Home', 'About', 'Projects', 'Contact'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton onClick={() => handleNavigate(
              index === 0 ? 'home' : index === 1 ? 'about' : index === 2 ? 'projects' : 'contact'
            )}>
              <ListItemIcon>
                {index === 0 && <HomeIcon />}
                {index === 1 && <InfoIcon />}
                {index === 2 && <WorkIcon />}
                {index === 3 && <ContactIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const services = [
    {
      icon: <CodeIcon sx={{ fontSize: 40 }} />,
      title: 'Web Development',
      description: 'Modern React applications with Material-UI',
      color: '#1976d2',
    },
    {
      icon: <MobileIcon sx={{ fontSize: 40 }} />,
      title: 'Mobile Apps',
      description: 'Cross-platform mobile solutions',
      color: '#dc004e',
    },
    {
      icon: <DesignIcon sx={{ fontSize: 40 }} />,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive interfaces',
      color: '#2e7d32',
    },
    {
      icon: <DataIcon sx={{ fontSize: 40 }} />,
      title: 'Data Analytics',
      description: 'Insights from complex data sets',
      color: '#ed6c02',
    },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React and Node.js',
      image: 'https://source.unsplash.com/400x300/?ecommerce',
      tags: ['React', 'Node.js', 'MongoDB', 'Material-UI'],
      rating: 5,
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management with real-time updates',
      image: 'https://source.unsplash.com/400x300/?task',
      tags: ['React', 'Firebase', 'Material-UI', 'TypeScript'],
      rating: 4,
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio showcasing development skills',
      image: 'https://source.unsplash.com/400x300/?portfolio',
      tags: ['React', 'Material-UI', 'Responsive', 'Modern'],
      rating: 5,
    },
  ];

  const skills = [
    { name: 'React', level: 90 },
    { name: 'Material-UI', level: 95 },
    { name: 'JavaScript', level: 88 },
    { name: 'TypeScript', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 75 },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* App Bar */}
      <AppBar position="fixed" sx={{
        zIndex: theme.zIndex.drawer + 1,
        width: { sm: `calc(100% - 240px)` },
        ml: { sm: '240px' },
      }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Demo Portfolio
          </Typography>
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 2 }}>
            <Button color="inherit" onClick={() => handleNavigate('home')}>Home</Button>
            <Button color="inherit" onClick={() => handleNavigate('about')}>About</Button>
            <Button color="inherit" onClick={() => handleNavigate('projects')}>Projects</Button>
            <Button color="inherit" onClick={handleContactOpen}>
              Contact
            </Button>
          </Box>
          <IconButton color="inherit" onClick={handleMenuOpen}>
            <Avatar sx={{ width: 32, height: 32 }}>RT</Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
            <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box
        component="nav"
        sx={{
          width: { sm: 240 },
          flexShrink: { sm: 0 },
          position: 'fixed',
          left: 0,
          top: 0,
          height: '100vh',
          zIndex: theme.zIndex.drawer,
        }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: 240,
              position: 'fixed',
              left: 0,
              top: 0,
              height: '100vh',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - 240px)` },
          mt: 8,
          ml: { sm: '240px' },
        }}
      >
        {/* Anchor: Home */}
        <Box ref={homeRef} />
        {/* Hero Section */}
        <Paper
          elevation={0}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            p: 6,
            borderRadius: 4,
            mb: 6,
            textAlign: 'center',
          }}
        >
          <Typography variant="h1" gutterBottom>
            Welcome to My Portfolio
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Full-Stack Developer & UI/UX Designer
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              startIcon={<WorkIcon />}
              onClick={handleContactOpen}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<InfoIcon />}
              sx={{ color: 'white', borderColor: 'white' }}
            >
              Learn More
            </Button>
          </Stack>
        </Paper>

        {/* Anchor: About */}
        <Box ref={aboutRef} />
        {/* Services Section */}
        <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
          Services
        </Typography>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 3,
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    transition: 'transform 0.3s ease-in-out',
                  },
                }}
              >
                <Box
                  sx={{
                    color: service.color,
                    mb: 2,
                    p: 2,
                    borderRadius: '50%',
                    backgroundColor: `${service.color}15`,
                  }}
                >
                  {service.icon}
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h2" gutterBottom>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Skills Section */}
        <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
          Skills & Expertise
        </Typography>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom>
                Technical Skills
              </Typography>
              {skills.map((skill, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">{skill.name}</Typography>
                    <Typography variant="body2" color="primary">
                      {skill.level}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              ))}
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom>
                Interactive Components
              </Typography>
              <Stack spacing={3}>
                <Box>
                  <Typography variant="body2" gutterBottom>
                    Rating: {rating}/5
                  </Typography>
                  <Rating
                    value={rating}
                    onChange={(event, newValue) => setRating(newValue)}
                    size="large"
                  />
                </Box>
                <Box>
                  <Typography variant="body2" gutterBottom>
                    Slider Value: {sliderValue}
                  </Typography>
                  <Slider
                    value={sliderValue}
                    onChange={(event, newValue) => setSliderValue(newValue)}
                    aria-label="Default"
                    valueLabelDisplay="auto"
                  />
                </Box>
                <FormControlLabel
                  control={
                    <Switch
                      checked={switchValue}
                      onChange={(event) => setSwitchValue(event.target.checked)}
                    />
                  }
                  label="Toggle Switch"
                />
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Anchor: Projects */}
        <Box ref={projectsRef} />
        {/* Projects Section */}
        <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
          Featured Demo Projects
        </Typography>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {projects.map((project, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={project.image}
                  alt={project.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h2" gutterBottom>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {project.description}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    {project.tags.map((tag, tagIndex) => (
                      <Chip
                        key={tagIndex}
                        label={tag}
                        size="small"
                        sx={{ mr: 1, mb: 1 }}
                      />
                    ))}
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Rating value={project.rating} readOnly size="small" />
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      ({project.rating}/5)
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button size="small" startIcon={<FavoriteIcon />}>
                    Like
                  </Button>
                  <Button size="small" startIcon={<ShareIcon />}>
                    Share
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Tabs Section */}
        <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
          Experience & Education
        </Typography>
        <Paper sx={{ mb: 6 }}>
          <Tabs
            value={activeTab}
            onChange={(event, newValue) => setActiveTab(newValue)}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="Experience" />
            <Tab label="Education" />
            <Tab label="Certifications" />
          </Tabs>
          <Box sx={{ p: 3 }}>
            {activeTab === 0 && (
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Senior Frontend Developer
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Tech Company • 2025 - Present
                    </Typography>
                    <Typography variant="body2">
                      Led development of multiple React applications using Material-UI.
                    </Typography>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Full-Stack Developer
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Startup • 2024 - 2025
                    </Typography>
                    <Typography variant="body2">
                      Built end-to-end solutions with modern web technologies.
                    </Typography>
                  </Card>
                </Grid>
              </Grid>
            )}
            {activeTab === 1 && (
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Computer Science Degree
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      University • 2016 - 2020
                    </Typography>
                    <Typography variant="body2">
                      Graduated with honors in Computer Science.
                    </Typography>
                  </Card>
                </Grid>
              </Grid>
            )}
            {activeTab === 2 && (
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Card sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h6" gutterBottom>
                      AWS Certified
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Cloud Solutions Architect
                    </Typography>
                  </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h6" gutterBottom>
                      Google Certified
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Mobile Web Specialist
                    </Typography>
                  </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h6" gutterBottom>
                      Microsoft Certified
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Azure Developer Associate
                    </Typography>
                  </Card>
                </Grid>
              </Grid>
            )}
          </Box>
        </Paper>

        {/* Accordion Section */}
        <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
          FAQ
        </Typography>
        <Paper sx={{ mb: 6 }}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">What technologies do you use?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                I primarily work with React, Material-UI, Node.js, and modern web technologies.
                I'm also experienced with TypeScript, Python, and various cloud platforms.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">How long does a typical project take?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                Project timelines vary depending on complexity. A simple website might take 2-4 weeks,
                while a complex application could take 3-6 months or more.
              </Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">Do you provide ongoing support?</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                Yes, I offer ongoing maintenance and support packages to ensure your project
                continues to run smoothly and stays up-to-date with the latest technologies.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </Paper>

        {/* Anchor: Contact */}
        <Box ref={contactRef} />
        {/* Contact Section */}
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h3" gutterBottom>
            Let's Work Together
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Ready to start your next project? Get in touch!
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              startIcon={<EmailIcon />}
              onClick={handleContactOpen}
            >
              Send Message
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<PhoneIcon />}
            >
              Call Now
            </Button>
          </Stack>
        </Paper>
      </Box>

      {/* Contact Dialog */}
      <Dialog open={contactOpen} onClose={handleContactClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          Contact Me
          <IconButton
            aria-label="close"
            onClick={handleContactClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <TextField
              fullWidth
              label="Name"
              variant="outlined"
              required
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              variant="outlined"
              required
            />
            <TextField
              fullWidth
              label="Subject"
              variant="outlined"
              required
            />
            <TextField
              fullWidth
              label="Message"
              multiline
              rows={4}
              variant="outlined"
              required
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleContactClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" startIcon={<SendIcon />}>
            Send Message
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success">
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Speed Dial */}
      <SpeedDial
        ariaLabel="SpeedDial"
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
        icon={<SpeedDialIcon />}
      >
        <SpeedDialAction
          icon={<GitHubIcon />}
          tooltipTitle="GitHub"
        />
        <SpeedDialAction
          icon={<LinkedInIcon />}
          tooltipTitle="LinkedIn"
        />
        <SpeedDialAction
          icon={<TwitterIcon />}
          tooltipTitle="Twitter"
        />
        <SpeedDialAction
          icon={<EmailIcon />}
          tooltipTitle="Email"
          onClick={handleContactOpen}
        />
      </SpeedDial>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="scroll to top"
        sx={{ position: 'fixed', bottom: 80, right: 16 }}
      >
        <ArrowUpwardIcon />
      </Fab>
    </Box>
  );
}

export default App;
