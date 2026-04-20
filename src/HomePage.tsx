import React, { useEffect, useState } from 'react';
import LayoutDefault from './LayoutDefault';
import {
  Box,
  Button,
  CardActionArea,
  CardContent,
  Container,
  Grid,
  Typography,
  Paper,
  Chip,
  Stack,
} from '@mui/material';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import ReportLostItem from '../public/report-lost-item.png';
import ReportFoundItem from '../public/report-found-item.png';
import ClaimItem from '../public/claim-item.png';
import { useNavigate } from 'react-router';
import { useSpace } from './context/SpaceContext';

function HomePage() {
  const navigate = useNavigate();
  const { space } = useSpace();
  const [userInfo, setUserInfo] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch('./Backend/userinfo.php', {
      credentials: 'include',
    })
      .then((response) => response.json())
      .then((data) => setUserInfo(data))
      .catch((error) => console.error('Error fetching user info:', error));
  }, []);

  const actionCards = [
    {
      title: 'Report lost',
      subtitle: 'Post what you lost with details and photos',
      image: ReportLostItem,
      action: () => navigate('/report-lost-item'),
      accent: '#2dd4bf',
      glow: 'rgba(45, 212, 191, 0.35)',
    },
    {
      title: 'Report found',
      subtitle: 'Help something get back to its owner',
      image: ReportFoundItem,
      action: () => navigate('/report-found-item'),
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.3)',
    },
    {
      title: 'Claim an item',
      subtitle: 'Match listings and start a conversation',
      image: ClaimItem,
      action: () => navigate('/claim'),
      accent: '#fbbf24',
      glow: 'rgba(251, 191, 36, 0.32)',
    },
  ];

  return (
    <LayoutDefault>
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 }, position: 'relative' }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'stretch', sm: 'center' }}
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Box>
            {userInfo.user_id ? (
              <Typography variant="body1" color="text.secondary">
                Welcome back,{' '}
                <Box component="span" color="primary.light" fontWeight={700}>
                  {userInfo.first_name}
                </Box>
              </Typography>
            ) : (
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Button variant="contained" color="primary" onClick={() => navigate('/login')}>
                  Sign in
                </Button>
                <Button variant="outlined" color="inherit" onClick={() => navigate('/register')}>
                  Create account
                </Button>
              </Stack>
            )}
          </Box>
          <Chip
            icon={<AutoAwesomeOutlinedIcon sx={{ '&&': { fontSize: 18 } }} />}
            label={`${space.shortLabel} space`}
            sx={{
              alignSelf: { xs: 'flex-start', sm: 'center' },
              borderColor: 'glass.border',
              bgcolor: 'glass.main',
              color: 'text.secondary',
              fontWeight: 600,
            }}
            variant="outlined"
          />
        </Stack>

        {/* Hero */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: 4,
            p: { xs: 3, md: 6 },
            mb: 5,
            overflow: 'hidden',
            border: '1px solid',
            borderColor: 'glass.border',
            background:
              'linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.55) 50%, rgba(13,148,136,0.12) 100%)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: -1,
              background: `radial-gradient(circle at 20% 30%, ${space.accent}22, transparent 45%)`,
              pointerEvents: 'none',
            }}
          />
          <Box sx={{ position: 'relative', maxWidth: 720 }}>
            <Typography
              variant="overline"
              sx={{
                letterSpacing: '0.25em',
                color: 'primary.light',
                fontWeight: 700,
                display: 'block',
                mb: 1.5,
              }}
            >
              Lost & found, reimagined
            </Typography>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                mb: 2,
                background: 'linear-gradient(120deg, #f8fafc 0%, #cbd5e1 40%, #5eead4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Reunite people with what they lost
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 0, lineHeight: 1.6 }}>
              A focused feed for your {space.shortLabel.toLowerCase()}—report, browse, and claim with clarity.
              Built for trust at human scale.
            </Typography>
          </Box>
        </Box>

        {/* Action cards */}
        <Grid container spacing={3} justifyContent="center" sx={{ mb: 6 }}>
          {actionCards.map((item) => (
            <Grid item key={item.title} xs={12} sm={6} md={4}>
              <Paper
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'glass.border',
                  bgcolor: 'glass.main',
                  overflow: 'hidden',
                  transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.35s',
                  transform: 'perspective(1200px) rotateX(0deg)',
                  '&:hover': {
                    transform: 'perspective(1200px) rotateX(2deg) translateY(-6px)',
                    boxShadow: `0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px ${item.glow}, 0 0 40px ${item.glow}`,
                  },
                }}
              >
                <CardActionArea
                  onClick={item.action}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    minHeight: 360,
                  }}
                >
                  <Box
                    sx={{
                      px: 3,
                      pt: 3,
                      pb: 1,
                      display: 'flex',
                      justifyContent: 'center',
                      background: `radial-gradient(ellipse at 50% 0%, ${item.glow}, transparent 65%)`,
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image}
                      alt=""
                      sx={{
                        width: 200,
                        height: 200,
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.35))',
                        transition: 'transform 0.4s ease',
                        '.MuiCardActionArea-root:hover &': {
                          transform: 'translateY(-4px) scale(1.02)',
                        },
                      }}
                    />
                  </Box>
                  <CardContent sx={{ flexGrow: 1, textAlign: 'left', pt: 2 }}>
                    <Typography
                      variant="h5"
                      component="h2"
                      sx={{
                        fontFamily: '"Syne", sans-serif',
                        fontWeight: 800,
                        color: item.accent,
                        mb: 1,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                      {item.subtitle}
                    </Typography>
                  </CardContent>
                  <Box
                    sx={{
                      height: 4,
                      width: '100%',
                      background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                      opacity: 0.85,
                    }}
                  />
                </CardActionArea>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'glass.border',
            bgcolor: 'rgba(15,23,42,0.5)',
            textAlign: 'center',
          }}
        >
          <Typography variant="h6" sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, mb: 1.5 }}>
            Why a dedicated portal?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 720, mx: 'auto', lineHeight: 1.8 }}>
            Social feeds bury posts; marketplaces attract spam. A space-scoped lost-and-found channel stays relevant,
            kind, and fast—whether you run a campus, a café, or a neighborhood block.
          </Typography>
        </Paper>
      </Container>
    </LayoutDefault>
  );
}

export default HomePage;
