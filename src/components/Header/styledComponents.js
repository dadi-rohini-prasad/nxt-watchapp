import styled from 'styled-components'

export const NavContainer = styled.nav`
display:flex;
flex-direction:row;
align-items:center;
padding:20px;

@media (min-width:768px){
    padding-left:3%;
    padding-right:3%;
}
`

export const WebsiteLogo = styled.img`
width:80px;

@media (min-width:768px){
    width:110px;
}
`

export const NavButtonsContainer = styled.div`
display:flex;
align-items:center;
backgroun-color: ${props => (props.isDarkTheme ? '#231f20' : '#ffffff')}
`
export const ThemeButton = styled.button`
border-width:0px;
background-color:transparant;
cursor:pointer;
outline:none;
`
