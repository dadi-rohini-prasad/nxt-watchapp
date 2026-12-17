import {NotFoundRouteContainer, NotFoundImg} from './styledComponents'

const notFoundImageUrl =
  'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'

const NotFound = () => (
  <NotFoundRouteContainer>
    <NotFoundImg src={notFoundImageUrl} alt="not found" />
  </NotFoundRouteContainer>
)

export default NotFound
