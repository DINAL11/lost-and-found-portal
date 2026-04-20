import * as React from 'react';
import Chip from '@mui/material/Chip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { SPACE_TYPES, type SpaceTypeId } from '../constants/spaceTypes';
import { useSpace } from '../context/SpaceContext';

/**
 * Lets the user pick which kind of space they are using (client-only until backend tenants exist).
 */
export default function SpacePicker() {
  const { space, setSpaceTypeId } = useSpace();
  const [anchor, setAnchor] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchor);

  return (
    <>
      <Chip
        icon={<PlaceOutlinedIcon sx={{ fontSize: 18 }} />}
        label={space.shortLabel}
        onClick={(e) => setAnchor(e.currentTarget)}
        sx={{
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'glass.border',
          bgcolor: 'glass.main',
          color: 'text.primary',
          fontWeight: 600,
          maxWidth: { xs: 140, sm: 'none' },
          '& .MuiChip-label': { px: 1 },
        }}
        size="small"
      />
      <Menu
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        MenuListProps={{ dense: true }}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 280,
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'glass.border',
            backdropFilter: 'blur(12px)',
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="caption" color="text.secondary" display="block">
            Your area type
          </Typography>
          <Typography variant="body2" fontWeight={600}>
            Listings will scope here when multi-space goes live
          </Typography>
        </Box>
        {SPACE_TYPES.map((s) => (
          <MenuItem
            key={s.id}
            selected={s.id === space.id}
            onClick={() => {
              setSpaceTypeId(s.id as SpaceTypeId);
              setAnchor(null);
            }}
            sx={{ alignItems: 'flex-start', py: 1.5, gap: 1 }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: s.accent,
                mt: 0.6,
                flexShrink: 0,
              }}
            />
            <Box>
              <Typography variant="body2" fontWeight={600}>
                {s.label}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {s.description}
              </Typography>
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
