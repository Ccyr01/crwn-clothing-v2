import { Fragment } from 'react/cjs/react-jsx-runtime.production.min';
import { Outlet, Link } from 'react-router-dom';
import { ReactComponent as CrwnLogo} from '../../assets/crown.svg';
import './nav.styles.scss';

const Nav = () => {
  return(
    <Fragment>
      <div className='nav'>
        <Link className='logo-container' to='/'>
          <CrwnLogo className='logo'/>
        </Link>
          
        <div className='nav-links-container'>
          <Link className='nav-link' to='/shop'>
            Shop
          </Link>
          <Link className='sign-in' to='/sign-in'>
            Sign In
          </Link>
        </div>
      </div>
      <Outlet />
    </Fragment>
  );
};

export default Nav;