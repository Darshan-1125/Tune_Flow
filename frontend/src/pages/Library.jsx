import MainContent from "../components/MainContent";

function Library(props) {
  return (
    <MainContent
      {...props}
      activePage="library"
    />
  );
}

export default Library;