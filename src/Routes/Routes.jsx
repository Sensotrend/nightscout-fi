import React from 'react';
import {
  Link,
  Redirect,
  Route,
  BrowserRouter as Router,
  Switch,
} from 'react-router-dom';

import Eula from '../Eula/Eula';
import Footer from '../Footer/Footer';
import Instructions from '../Instructions/Instructions';
import Privacy from '../Privacy/Privacy';
import Story from '../Story/Story';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

const ArchiveNotice = () => (
  <aside className="warning">
    <strong>Nightscout Connect -palvelun toiminta päättyi 30.11.2023.</strong>
    {' '}
    Tämä sivu on säilytetty arkistoksi, eikä sen sisältö ole enää ajantasainen.
    {' '}
    <Link to="/">Lue palvelun tarina</Link>
  </aside>
);

const archived = Component => props => (
  <>
    <ArchiveNotice />
    <Component {...props} />
  </>
);

const ArchivedEula = archived(Eula);
const ArchivedInstructions = archived(Instructions);
const ArchivedPrivacy = archived(Privacy);

const Routes = () => (
  <Router basename={base}>
    <Switch>
      <Route exact path="/" component={Story} />
      <Route path="/eula" component={ArchivedEula} />
      <Route path="/instructions" component={ArchivedInstructions} />
      <Route path="/privacy" component={ArchivedPrivacy} />
      <Redirect to="/" />
    </Switch>
    <Footer />
  </Router>
);

export default Routes;
