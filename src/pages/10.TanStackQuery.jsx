import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

const fetchPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    if (!response.ok) {
        throw new Error('Failed to fetch posts');
    }
    return response.json();
};

function PostsList() {
    const { data, isLoading, error } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
    });

    if (isLoading) return <p>Loading posts...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
        <div>
            <h2>Posts (Fetched with TanStack Query)</h2>
            <ul>
                {data?.map((post) => (
                    <li key={post.id}>
                        <h4>{post.title}</h4>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function TanStackQuery() {
    return (
        <QueryClientProvider client={queryClient}>
            <div>
                <h1>TanStack Query (React Query) Example</h1>

                <PostsList />

                <h3>How it works:</h3>

                <h3>useQuery returns:</h3>
                <ul>
                    <li><strong>data:</strong> The fetched data from the server</li>
                    <li><strong>isLoading:</strong> True while data is being fetched</li>
                    <li><strong>error:</strong> Error object if fetch fails</li>
                    <li><strong>isSuccess:</strong> True when data is successfully fetched</li>
                    <li><strong>refetch:</strong> Function to manually refetch data</li>
                </ul>
            </div>
        </QueryClientProvider>
    );
}

export default TanStackQuery;
