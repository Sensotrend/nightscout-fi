import React from 'react';
import { createRoot } from 'react-dom/client';

import 'normalize.css';
import Routes from './Routes/Routes';
import './main.scss';

createRoot(document.getElementById('root')).render(<Routes />);
