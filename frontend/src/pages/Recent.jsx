import MainContent from "../components/MainContent";

function Recent(props) {
  return (
    <MainContent
      {...props}
      activePage="recent"
    />
  );
}

export default Recent;