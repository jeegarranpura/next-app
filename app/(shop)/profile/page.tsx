import ShopLayout from "@/components/layout/ShopLayout";
import ProfileSidebar from "@/components/profile/ProfileSidebar";
import ProfileDashboard from "@/components/profile/ProfileDashboard";

export default function ProfilePage() {
  return (
    <ShopLayout showMobileNav={false}>
      <main className="max-w-[1440px] mx-auto px-margin-desktop py-lg grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <ProfileSidebar />
        <ProfileDashboard />
      </main>
    </ShopLayout>
  );
}
