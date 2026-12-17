import styled from 'styled-components'

export const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background-color: #ffffff;
  font-family: 'Roboto', sans-serif;
`

export const LoginForm = styled.form`
  width: 100%;
  max-width: 360px;
  padding: 40px 24px;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0px 4px 16px 0px rgba(7, 7, 7, 0.08);
  display: flex;
  flex-direction: column;

  @media screen and (min-width: 768px) {
    max-width: 400px;
    padding: 48px 40px;
  }

  @media screen and (max-width: 360px) {
    padding: 32px 16px;
  }
`

export const LoginLogo = styled.img`
  width: 140px;
  align-self: center;
  margin-bottom: 32px;

  @media screen and (min-width: 768px) {
    width: 160px;
  }

  @media screen and (max-width: 360px) {
    width: 120px;
  }
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`

export const InputLabel = styled.label`
  font-size: 12px;
  font-weight: 700;
  color: #7e858e;
  margin-bottom: 6px;
`

export const InputField = styled.input`
  height: 40px;
  padding: 8px 16px;
  font-size: 14px;
  color: #1e293b;
  border: 1px solid #d7dfe9;
  border-radius: 2px;
  outline: none;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #3b82f6;
  }

  @media screen and (min-width: 768px) {
    height: 44px;
  }
`

export const ShowPasswordContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 24px;
`

export const CheckboxInput = styled.input`
  width: 16px;
  height: 16px;
  margin: 0 8px 0 0;
  cursor: pointer;
`

export const ShowPasswordLabel = styled.label`
  font-size: 14px;
  color: #000000;
  cursor: pointer;
`

export const LoginButton = styled.button`
  height: 40px;
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  background-color: #3b82f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background-color: #2563eb;
  }

  @media screen and (min-width: 768px) {
    height: 44px;
  }
`
export const ErrorMsg = styled.p`
font-size:15px;
margin-top:10px;
color:#ff0b37;

`
