import GlobalStyle from "@/styles";
import Head from "next/head";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function App({ Component, pageProps }) {
  const { data, error } = useSWR(
    `https://gateway.marvel.com/v1/public/comics?ts=1&format=comic&apikey=DEIN_MARVEL_API_KEY&hash=DEIN_MARVEL_HASH`,
    fetcher
  );
  const results = data?.data.results;
  return (
    <>
      <GlobalStyle />
      <Head>
        <title>Capstone Project - Rent-a-Comic</title>
      </Head>
      <Header></Header>
      <Component {...pageProps} data={results} error={error} />
      <Navigation></Navigation>
    </>
  );
}
