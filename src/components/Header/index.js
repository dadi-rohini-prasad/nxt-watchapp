import {FaMoon} from 'react-icons/fa'

import {BsSun} from 'react-icons/bs'

import ThemeContext from '../../context/ThemeContext'

import {
  NavContainer,
  WebsiteLogo,
  Select,
  Options,
  ThemeButton,
  SmLogoutButton,
  LgLogoutButton,
  NavButtonsContainer,
} from './styledComponents'

const Header = () => (
  <ThemeContext.Consumer>
    {value => {
      const {changeTheme, isDarkTheme} = value
      const onClickTheme = () => {
        changeTheme()
      }

      return (
        <NavContainer>
          <WebsiteLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />

          <NavButtonsContainer isDarkTheme={isDarkTheme}>
            <ThemeButton onClick={onClickTheme}>
              {isDarkTheme ? <FaMoon /> : <BsSun />}
            </ThemeButton>
          </NavButtonsContainer>
        </NavContainer>
      )
    }}
  </ThemeContext.Consumer>
)

export default Header
