type Tstatus = "draft" | "published";

interface IPost {
    id: string;
    title: string;
    slug: string;
    content: string;
    tags: string[];
    status: Tstatus;
    createdAt: Date;
    updatedAt: Date;
}