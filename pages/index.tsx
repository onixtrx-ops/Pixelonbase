import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Based Pixel Gang</title>
        <meta name="description" content="Official minting site for Based Pixel Gang" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
          Based Pixel Gang
        </h1>
        <p className="text-lg md:text-xl mb-8 text-center max-w-xl">
          The first generative pixel-style artwork on Base. Mint your piece of pixel history now.
        </p>

        <a
          href="https://seadrop.xyz"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-black font-semibold py-3 px-6 rounded hover:bg-gray-200 transition"
        >
          Mint Now
        </a>

        <div className="flex gap-4 mt-10">
          <a href="https://opensea.io/collection/based-pixel-gang" target="_blank" rel="noopener noreferrer">
            <img src="/opensea.svg" alt="OpenSea" className="w-8 h-8" />
          </a>
          <a href="https://x.com/DepixelatorX" target="_blank" rel="noopener noreferrer">
            <img src="/twitter.svg" alt="Twitter" className="w-8 h-8" />
          </a>
        </div>
      </main>
    </>
  )
}