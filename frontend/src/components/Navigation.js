import { NavLink, useLocation } from 'react-router-dom';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import navigation from '../data/navigation';

function Navigation({ onNavigate }) {
  const { pathname } = useLocation();

  return (
    <List component="nav" aria-label="Navigation principale" sx={{ p: 1 }}>
      {navigation.map(({ to, label, Icon }) => {
        const selected = pathname === to;
        return (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            selected={selected}
            aria-current={selected ? 'page' : undefined}
            onClick={onNavigate}
            sx={{
              borderRadius: 1,
              mb: 0.5,
              '&.Mui-selected, &.Mui-selected:hover': {
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                '& .MuiListItemIcon-root': { color: 'primary.contrastText' },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: 'primary.main' }}>
              <Icon />
            </ListItemIcon>
            <ListItemText primary={label} slotProps={{ primary: { fontWeight: 600 } }} />
          </ListItemButton>
        );
      })}
    </List>
  );
}

export default Navigation;
