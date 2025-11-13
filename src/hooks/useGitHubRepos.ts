import { useQuery } from '@tanstack/react-query'

interface GitHubRepo {
  id: number
  name: string
  description: string
  html_url: string
  homepage: string | null
  topics: string[]
  stargazers_count: number
  language: string
}

export function useGitHubRepos(username: string) {
  return useQuery({
    queryKey: ['github-repos', username],
    queryFn: async () => {
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
      )
      if (!response.ok) throw new Error('Failed to fetch repos')
      return response.json() as Promise<GitHubRepo[]>
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: !!username,
  })
}
