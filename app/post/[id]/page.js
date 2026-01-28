import Post from "../../../components/Post";

export async function generateMetadata({ params }) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/post/${params.id}`,
      { cache: "no-store" }
    );
    const post =await res.json();
    return {
      title: post.title
    };
  } catch (error) {
    return { title: "Post" };
  }
}

export default function Page({ params }) {
  return <Post params={params} />;
}
