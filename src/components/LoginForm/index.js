import {Component} from 'react'

import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import {
  LoginContainer,
  LoginForm,
  LoginLogo,
  InputContainer,
  InputLabel,
  InputField,
  ShowPasswordContainer,
  CheckboxInput,
  ShowPasswordLabel,
  LoginButton,
  ErrorMsg,
} from './styledComponents'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
  }

  submitForm = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt-token', jwtToken, {expires: 2})
    history.replace('/')
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onToggleShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const loginApi = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(loginApi, options)
    const data = await response.json()
    if (response.status === 200) {
      this.submitForm(data.jwt_token)
    } else {
      this.setState({errorMsg: data.error_msg})
    }
  }

  render() {
    const {username, password, showPassword, errorMsg} = this.state
    const passwordType = showPassword ? 'text' : 'password'

    const token = Cookies.get('jwt-token')

    if (token !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <LoginContainer>
        <LoginForm onSubmit={this.onSubmitForm}>
          <LoginLogo
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />

          <InputContainer>
            <InputLabel htmlFor="username">USERNAME</InputLabel>
            <InputField
              type="text"
              id="username"
              placeholder="Username"
              value={username}
              onChange={this.onChangeUsername}
            />
          </InputContainer>

          <InputContainer>
            <InputLabel htmlFor="password">PASSWORD</InputLabel>
            <InputField
              type={passwordType}
              id="password"
              placeholder="Password"
              value={password}
              onChange={this.onChangePassword}
            />
          </InputContainer>

          <ShowPasswordContainer>
            <CheckboxInput
              type="checkbox"
              id="showPassword"
              checked={showPassword}
              onChange={this.onToggleShowPassword}
            />
            <ShowPasswordLabel htmlFor="showPassword">
              Show Password
            </ShowPasswordLabel>
          </ShowPasswordContainer>

          <LoginButton type="submit">Login</LoginButton>
          <ErrorMsg>{errorMsg}</ErrorMsg>
        </LoginForm>
      </LoginContainer>
    )
  }
}

export default Login
