import { useQuery, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

// Create QueryClient with caching configuration
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes - data is fresh for 5 minutes
            gcTime: 1000 * 60 * 10, // 10 minutes - cache persists for 10 minutes
        },
    },
});

const fetchPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    if (!response.ok) {
        throw new Error('Failed to fetch posts');
    }
    return response.json();
};

function PostsList() {
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,
    });

    if (isLoading) return <p>Loading posts...</p>;
    if (error) return <p>Error: {error.message}</p>;

    return (
        <div>
            <h2>Posts (Fetched with TanStack Query)</h2>
            <button onClick={() => refetch()}>
                {isFetching ? 'Refetching...' : 'Refetch Data'}
            </button>
            <p>{isFetching ? 'Fetching fresh data...' : 'Data is cached'}</p>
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
                <h1>TanStack Query (React Query) Example with Caching</h1>

                <h3>What is TanStack Query?</h3>
                <p>TanStack Query is a powerful library for managing server state and fetching data in React</p>

                <h3>Caching Configuration:</h3>
                <ul>
                    <li><strong>staleTime:</strong> 5 minutes - Data is considered fresh for 5 minutes</li>
                    <li><strong>gcTime:</strong> 10 minutes - Cache is kept for 10 minutes before garbage collection</li>
                </ul>

                <PostsList />
                
                <h3>Caching Benefits:</h3>
                <ul>
                    <li>Reduces API calls</li>
                    <li>Faster data display from cache</li>
                    <li>Automatic background refetching</li>
                    <li>Better user experience</li>
                </ul>

                <h3>useQuery returns:</h3>
                <ul>
                    <li><strong>data:</strong> The fetched data from the server</li>
                    <li><strong>isLoading:</strong> True while data is being fetched</li>
                    <li><strong>isFetching:</strong> True while fetching (even if cached)</li>
                    <li><strong>error:</strong> Error object if fetch fails</li>
                    <li><strong>refetch:</strong> Function to manually refetch data</li>
                </ul>
            </div>
        </QueryClientProvider>
    );
}

export default TanStackQuery;
