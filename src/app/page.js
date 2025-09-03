
import Header from './components/Header'; // Client Component
import Article from './components/Article'; 
import UpperHeader from './components/Upperheader'; 

export default async function Home() {
 

  return (
    <>
      <UpperHeader/>
      <Header />
      <Article/>
    </>
  );
}
