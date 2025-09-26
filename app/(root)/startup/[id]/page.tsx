import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import markdownit from "markdown-it";
import View from "@/components/View";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { Skeleton } from "@/components/ui/skeleton";
import StartupCard, { StartupTypeCard } from "@/components/StartupCard";
import { PLAYLIST_BY_SLUG_QUERY, STARTUP_BY_ID_QUERY } from "@/sanity/lib/queries";

const md = markdownit();

export const experimental_ppr = true;

export default async function Page( { params }: { params:Promise<{ id: string }> } ) {
    const id = (await params).id;
    const [post, { select: editorPosts }] = await Promise.all([
        client.fetch(STARTUP_BY_ID_QUERY, { id }),
        client.fetch(PLAYLIST_BY_SLUG_QUERY, {
            slug: "founder-s-pick",
        }),
    ]);

    if (!post) return notFound();

    const parsedContent = md.render(post?.pitch || "");

    return (
        <>
            <section className={"blue_container !min-h-[250px]"}>
                <p className={"tag"}>{formatDate(post?._createdAt)}</p>
                <h1 className="heading">{post.title}</h1>
                <p className="sub-heading !max-w-5xl !text-gray-100">{post.description}</p>
            </section>
            <section className={"section_container"}>
                <img src={post.image} alt="thumbnail" width={48} height={48} className="w-full h-auto rounded-xl aspect-video" />
                <div className={"space-x-5 mt-10 max-w-4xl mx-auto"}>
                    <div className={"flex-between gap-5"}>
                        <Link href={`/user/${post.author?._id}`} className={"flex gap-2 items-center mb-3"}>
                            <Image src={post.author.image} alt="avatar" width={64} height={64} className="rounded-full drop-shadow-[0_0_7.5px_rgba(255,255,255,0.5)]" />
                            <div>
                                <p className="text-20-medium !text-blue-400">{post.author.name}</p>
                                <p className="text-16-medium !text-gray-100">@{post.author.username}</p>
                            </div>
                        </Link>

                        <p className="category-tag">{post.category}</p>
                    </div>
                    <h3 className={"mt-5 text-30-bold"}>Pitch Details</h3>
                    {parsedContent ? (
                        <article className="prose max-w-4xl font-work-sans break-all" dangerouslySetInnerHTML={{ __html: parsedContent }} />
                    ) : (
                        <p className="no-result">No details provided</p>
                    )}
                </div>
                <hr className="divider" />

                {editorPosts?.length > 0 && (
                    <div className="max-w-4xl mx-auto">
                        <p className="text-30-semibold">Founder&apos;s Pick</p>
                        <ul className="mt-7 card_grid-sm">
                            {editorPosts.map((post: StartupTypeCard, i: number) => (
                                <StartupCard key={i} post={post} />
                            ))}
                        </ul>
                    </div>
                )}

                <Suspense fallback={<Skeleton className="view-skeleton" />}>
                    <View id={id} />
                </Suspense>
            </section>
        </>
    );
}
