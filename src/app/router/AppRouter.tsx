import { Route, Routes } from "react-router-dom";
import { LoginPage } from "../../pages/login/LoginPage";
import { NotFoundPage } from "../../pages/not-found/NotFoundPage";
import { PostPage } from "../../pages/posts/PostPage";
import { ProfilePage } from "../../pages/profile/ProfilePage";
import { RegisterPage } from "../../pages/register/RegisterPage";
import { MainLayout } from "../layouts/MainLayout";

export function AppRouter() {
	return (
		<Routes>
			<Route element={<MainLayout />}>
				<Route path="/" element={<PostPage />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/profile" element={<ProfilePage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}