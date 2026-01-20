import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Account Settings</CardTitle>
          <CardDescription>Manage your account details and preferences.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">User settings will be available here in a future update.</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Study Preferences</CardTitle>
          <CardDescription>Customize your learning experience.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Study preferences will be available here in a future update.</p>
        </CardContent>
      </Card>
    </div>
  );
}
