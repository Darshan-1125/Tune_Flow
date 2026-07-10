import MainContent from "../components/MainContent";

function Favorites(props) {
  return (
    <MainContent
      {...props}
      activePage="favorites"
    />
  );
}

export default Favorites;