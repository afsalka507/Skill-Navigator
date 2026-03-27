import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface User {
  id: number;
  username: string;
  createdAt: string;
}

const ME_QUERY_KEY = ["auth", "me"];

async function fetchMe(): Promise<User | null> {
  const res = await fetch("/api/auth/me", { credentials: "include" });
  if (res.status === 401) return null; // Not authenticated - return null, not an error
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

async function loginFn(data: { username: string; password: string }) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Login failed");
  return json;
}

async function registerFn(data: { username: string; password: string }) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Registration failed");
  return json;
}

async function logoutFn() {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Logout failed");
  return res.json();
}

export function useAuth() {
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const {
    data: user,
    isLoading,
  } = useQuery<User | null>({
    queryKey: ME_QUERY_KEY,
    queryFn: fetchMe,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
  });

  const loginMutation = useMutation({
    mutationFn: (data: { username: string; password: string }) => loginFn(data),
    onSuccess: (data) => {
      queryClient.setQueryData(ME_QUERY_KEY, data.user);
      toast({ title: "Welcome back!", description: data.message });
      setLocation("/recommend");
    },
    onError: (error: Error) => {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid credentials",
        variant: "destructive",
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: (data: { username: string; password: string }) => registerFn(data),
    onSuccess: (data) => {
      queryClient.setQueryData(ME_QUERY_KEY, data.user);
      toast({ title: "Account Created!", description: data.message });
      setLocation("/recommend");
    },
    onError: (error: Error) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Could not create account",
        variant: "destructive",
      });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logoutFn,
    onSuccess: () => {
      queryClient.setQueryData(ME_QUERY_KEY, null);
      queryClient.clear();
      toast({ title: "Logged out", description: "You have been securely logged out." });
      setLocation("/auth");
    },
  });

  return {
    user: user ?? null,
    isAuthenticated: !!user,
    isLoading,
    error: null,
    login: (args: { data: { username: string; password: string } }) =>
      loginMutation.mutate(args.data),
    isLoggingIn: loginMutation.isPending,
    register: (args: { data: { username: string; password: string } }) =>
      registerMutation.mutate(args.data),
    isRegistering: registerMutation.isPending,
    logout: () => logoutMutation.mutate(),
    isLoggingOut: logoutMutation.isPending,
  };
}
