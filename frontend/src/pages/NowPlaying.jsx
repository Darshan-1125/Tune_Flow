import MainContent from "../components/MainContent";

function NowPlaying(props) {
  return (
    <MainContent
      {...props}
      activePage="nowplaying"
    />
  );
}

export default NowPlaying;

