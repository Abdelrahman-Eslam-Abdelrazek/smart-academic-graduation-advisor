import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCircle2, Database, GraduationCap, KeyRound, LogOut, Save, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import type { GraduationTarget, SpecializationOption, ProfileRecord } from './Profile.types';
import { SPECIALIZATION_OPTIONS, MOCK_INITIAL_PROFILE } from './Profile.mock';
import { isValidEgyptianPhone, isValidWhatsAppLink } from '@/lib/validation/common';

export function ProfilePage() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [phone, setPhone] = useState('');
  const [graduationTarget, setGraduationTarget] = useState<GraduationTarget>('4');
  const [summerPreference, setSummerPreference] = useState(false);
  const [specializations, setSpecializations] = useState<SpecializationOption[]>([]);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [browserPushNotifications, setBrowserPushNotifications] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingNotifications, setIsSavingNotifications] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const [profileFeedback, setProfileFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [notificationFeedback, setNotificationFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchProfile() {
      setIsLoading(true);
      setLoadError('');

      try {
        // Replace with GET /users/me and (if Student) GET /students/me
        await new Promise((resolve) => window.setTimeout(resolve, 200));
        if (!active) return;

        const data = MOCK_INITIAL_PROFILE;
        setProfile(data);
        setPhone(data.phone);
        setGraduationTarget(data.graduationTarget);
        setSummerPreference(data.summerPreference);
        setSpecializations(data.specializations);
        setWhatsappUrl(data.whatsappUrl);
        setEmailNotifications(data.emailNotifications);
        setBrowserPushNotifications(data.browserPushNotifications);
      } catch {
        if (!active) return;
        setLoadError('Failed to load profile details. Please try again.');
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    fetchProfile();
    return () => {
      active = false;
    };
  }, []);

  const isStudent = Boolean(profile?.roles.includes('Student'));

  function toggleSpecialization(spec: SpecializationOption) {
    setSpecializations((prev) =>
      prev.includes(spec) ? prev.filter((item) => item !== spec) : [...prev, spec]
    );
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;

    setProfileFeedback(null);

    if (!isValidEgyptianPhone(phone)) {
      setProfileFeedback({
        type: 'error',
        text: 'Phone number must be exactly 11 digits.',
      });
      return;
    }

    if (isStudent && !isValidWhatsAppLink(whatsappUrl)) {
      setProfileFeedback({
        type: 'error',
        text: 'WhatsApp link must use the https://wa.me/<number> format.',
      });
      return;
    }

    setIsSavingProfile(true);
    try {
      // PUT /users/me and (if Student) PUT /students/me
      await new Promise((resolve) => window.setTimeout(resolve, 300));
      setProfile({
        ...profile,
        phone: phone.trim(),
        graduationTarget,
        summerPreference,
        specializations,
        whatsappUrl: whatsappUrl.trim(),
      });
      setProfileFeedback({
        type: 'success',
        text: 'Profile details updated successfully.',
      });
    } catch {
      setProfileFeedback({
        type: 'error',
        text: 'Could not save profile changes. Please retry.',
      });
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handleSaveNotifications(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;

    setNotificationFeedback(null);
    setIsSavingNotifications(true);

    try {
      // PUT /users/me/notification-settings
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      setProfile({
        ...profile,
        emailNotifications,
        browserPushNotifications,
      });
      setNotificationFeedback({
        type: 'success',
        text: 'Notification preferences saved.',
      });
    } catch {
      setNotificationFeedback({
        type: 'error',
        text: 'Failed to update notification settings.',
      });
    } finally {
      setIsSavingNotifications(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordFeedback(null);

    if (!currentPassword.trim() || !newPassword.trim() || !confirmNewPassword.trim()) {
      setPasswordFeedback({
        type: 'error',
        text: 'Please complete all password fields.',
      });
      return;
    }

    if (newPassword.length < 6) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password must be at least 6 characters.',
      });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password and confirmation do not match.',
      });
      return;
    }

    setIsUpdatingPassword(true);
    try {
      // POST /auth/change-password
      await new Promise((resolve) => window.setTimeout(resolve, 300));
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setPasswordFeedback({
        type: 'success',
        text: 'Password updated successfully.',
      });
    } catch {
      setPasswordFeedback({
        type: 'error',
        text: 'Unable to change password. Verify your current password and try again.',
      });
    } finally {
      setIsUpdatingPassword(false);
    }
  }

  function handleLogout() {
    // Clear auth tokens/session in your auth store before navigating
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Main Content Area on Clean White Canvas */}
      <div className="min-h-screen flex flex-col min-w-0 bg-white">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Account / Profile (A5)</p>
            <h1 className="text-xl font-bold text-[#08172c] tracking-tight">My Profile</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-xs font-semibold">
              <Database className="w-3.5 h-3.5 text-sky-700" />
              <span>Source: {profile?.dataSource ?? 'Dummy'} • Read-Only University Sync</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/notifications')}
              aria-label="Notifications"
              className="relative p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-1.5 right-1.5" />
            </button>

            <div className="flex items-center gap-2.5 pl-1">
              <div className="w-8 h-8 rounded-full bg-amber-100 border border-amber-400 flex items-center justify-center text-xs font-bold text-amber-950">
                {(profile?.fullName?.[0] || 'Y').toUpperCase()}
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-slate-900">{profile?.fullName || 'Youssef'}</p>
                <p className="text-[11px] text-slate-500">
                  Code: {profile?.collegeCode || '20240418'}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6 space-y-6 max-w-5xl w-full mx-auto bg-white">
          {isLoading ? (
            <div className="space-y-6">
              <div className="h-28 bg-slate-100 rounded-2xl animate-pulse" />
              <div className="h-52 bg-slate-100 rounded-2xl animate-pulse" />
              <div className="h-64 bg-slate-100 rounded-2xl animate-pulse" />
            </div>
          ) : loadError || !profile ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900 space-y-3">
              <h2 className="text-lg font-bold">Profile Unavailable</h2>
              <p className="text-sm">{loadError || 'Unable to display profile data.'}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-xl bg-rose-700 text-white text-sm font-semibold hover:bg-rose-800 transition cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              {/* Hero Banner (Name + Email kept clean, yellow pill removed) */}
              <div className="rounded-2xl bg-gradient-to-r from-[#08172c] via-[#10294c] to-[#193b6b] text-white p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold">{profile.fullName}</h2>
                  <p className="text-xs sm:text-sm text-slate-200">{profile.email}</p>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>

              {/* Section 1 & Section 3: Read-Only University Info + Academic Advisor */}
              <section
                aria-labelledby="account-info-heading"
                className="bg-white border border-sky-200 rounded-2xl p-6 shadow-xs space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <h2 id="account-info-heading" className="text-base font-bold text-[#08172c]">
                      Account &amp; University Information
                    </h2>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100/80 text-sky-900 border border-sky-200">
                    <span>Read-Only</span>
                    <span>•</span>
                    <span>{profile.dataSource}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-sky-100/90 to-sky-50 border border-sky-200 shadow-2xs">
                    <p className="text-xs font-semibold text-sky-800">Full Name</p>
                    <p className="font-bold text-[#08172c] mt-1">{profile.fullName}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-100/90 to-indigo-50 border border-indigo-200 shadow-2xs">
                    <p className="text-xs font-semibold text-indigo-800">Email</p>
                    <p className="font-bold text-[#08172c] mt-1">{profile.email}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-gradient-to-br from-amber-100/90 to-amber-50 border border-amber-200 shadow-2xs">
                    <p className="text-xs font-semibold text-amber-900">Assigned Roles</p>
                    <p className="font-bold text-[#08172c] mt-1">{profile.roles.join(', ')}</p>
                  </div>

                  {isStudent && (
                    <>
                      <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-100/90 to-emerald-50 border border-emerald-200 shadow-2xs">
                        <p className="text-xs font-semibold text-emerald-800">College Code</p>
                        <p className="font-bold text-[#08172c] mt-1">
                          {profile.collegeCode || 'Not available'}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-100/90 to-cyan-50 border border-cyan-200 shadow-2xs">
                        <p className="text-xs font-semibold text-cyan-800">Admission Year</p>
                        <p className="font-bold text-[#08172c] mt-1">
                          {profile.admissionYear ?? 'Not available'}
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-gradient-to-br from-violet-100/90 to-violet-50 border border-violet-200 shadow-2xs">
                        <p className="text-xs font-semibold text-violet-800">Current Level</p>
                        <p className="font-bold text-[#08172c] mt-1">
                          {profile.currentLevel || 'Not available'}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {isStudent && (
                  <div className="p-4 rounded-xl bg-gradient-to-r from-amber-100/80 to-amber-50 border border-amber-200 shadow-2xs flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div className="flex items-center gap-2 text-[#08172c]">
                      <UserCheck className="w-4 h-4 text-amber-700" />
                      <span className="font-bold">Academic Advisor:</span>
                      <span className="font-medium">
                        {profile.academicAdvisorName
                          ? profile.academicAdvisorName
                          : 'No academic advisor assigned yet'}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/80 text-amber-950 border border-amber-300">
                      Read-Only
                    </span>
                  </div>
                )}
              </section>

              {/* Section 2: Editable Contact & Student Preferences */}
              <section
                aria-labelledby="editable-details-heading"
                className="bg-white border border-indigo-200 rounded-2xl p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2 border-b border-indigo-100 pb-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h2 id="editable-details-heading" className="text-base font-bold text-[#08172c]">
                      {isStudent ? 'Contact & Study Preferences' : 'Contact Details'}
                    </h2>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100/80 text-indigo-900 border border-indigo-200">
                    Editable
                  </span>
                </div>

                {profileFeedback && (
                  <div
                    role="status"
                    className={`mb-4 p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
                      profileFeedback.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{profileFeedback.text}</span>
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/90">
                      <label
                        htmlFor="profile-phone"
                        className="block text-sm font-semibold text-[#08172c] mb-1.5"
                      >
                        Phone Number (11 digits)
                      </label>
                      <input
                        id="profile-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={11}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="01012345678"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                      />
                    </div>

                    {isStudent && (
                      <>
                        <div className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/90">
                          <label
                            htmlFor="graduation-target"
                            className="block text-sm font-semibold text-[#08172c] mb-1.5"
                          >
                            Graduation Target
                          </label>
                          <select
                            id="graduation-target"
                            value={graduationTarget}
                            onChange={(e) =>
                              setGraduationTarget(e.target.value as GraduationTarget)
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                          >
                            <option value="3">3 Years</option>
                            <option value="3.5">3.5 Years</option>
                            <option value="4">4 Years</option>
                          </select>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/90">
                          <label
                            htmlFor="summer-preference"
                            className="block text-sm font-semibold text-[#08172c] mb-1.5"
                          >
                            Summer Semester Preference
                          </label>
                          <select
                            id="summer-preference"
                            value={summerPreference ? 'yes' : 'no'}
                            onChange={(e) => setSummerPreference(e.target.value === 'yes')}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                          >
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                          </select>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/90">
                          <label
                            htmlFor="whatsapp-link"
                            className="block text-sm font-semibold text-[#08172c] mb-1.5"
                          >
                            WhatsApp Link (Optional)
                          </label>
                          <input
                            id="whatsapp-link"
                            type="url"
                            value={whatsappUrl}
                            onChange={(e) => setWhatsappUrl(e.target.value)}
                            placeholder="https://wa.me/201012345678"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
                          />
                        </div>
                      </>
                    )}
                  </div>

                  {isStudent && (
                    <div className="p-4 rounded-xl bg-indigo-50/40 border border-indigo-100">
                      <span className="block text-sm font-semibold text-[#08172c] mb-2">
                        Specialization Interests (Multi-select)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SPECIALIZATION_OPTIONS.map((spec) => {
                          const selected = specializations.includes(spec);
                          return (
                            <button
                              key={spec}
                              type="button"
                              onClick={() => toggleSpecialization(spec)}
                              aria-pressed={selected}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                                selected
                                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                                  : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50 hover:border-indigo-200'
                              }`}
                            >
                              {spec}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      disabled={isSavingProfile}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold transition cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isSavingProfile ? 'Saving...' : 'Save Changes'}</span>
                    </button>
                  </div>
                </form>
              </section>

              {/* Section 4 & Section 5 Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Section 4: Notification Settings */}
                <section
                  aria-labelledby="notifications-heading"
                  className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-emerald-100 pb-4">
                      <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                        <Bell className="w-5 h-5" />
                      </div>
                      <h2 id="notifications-heading" className="text-base font-bold text-[#08172c]">
                        Notification Settings
                      </h2>
                    </div>

                    {notificationFeedback && (
                      <div
                        role="status"
                        className={`p-3 rounded-xl border text-xs font-medium ${
                          notificationFeedback.type === 'success'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}
                      >
                        {notificationFeedback.text}
                      </div>
                    )}

                    <form
                      id="notification-settings-form"
                      onSubmit={handleSaveNotifications}
                      className="space-y-3"
                    >
                      <label className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 cursor-pointer hover:bg-emerald-50 transition">
                        <div>
                          <p className="text-sm font-semibold text-[#08172c]">
                            Email Notifications
                          </p>
                          <p className="text-xs text-slate-500">
                            Receive updates via university email.
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={emailNotifications}
                          onChange={(e) => setEmailNotifications(e.target.checked)}
                          className="w-4 h-4 accent-emerald-600"
                        />
                      </label>

                      <label className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 cursor-pointer hover:bg-emerald-50 transition">
                        <div>
                          <p className="text-sm font-semibold text-[#08172c]">Browser Web Push</p>
                          <p className="text-xs text-slate-500">
                            Show real-time alerts in this browser.
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={browserPushNotifications}
                          onChange={(e) => setBrowserPushNotifications(e.target.checked)}
                          className="w-4 h-4 accent-emerald-600"
                        />
                      </label>
                    </form>
                  </div>

                  <div className="pt-5 mt-5 border-t border-emerald-100 flex justify-end">
                    <button
                      type="submit"
                      form="notification-settings-form"
                      disabled={isSavingNotifications}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold transition cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>{isSavingNotifications ? 'Saving...' : 'Save Preferences'}</span>
                    </button>
                  </div>
                </section>

                {/* Section 5: Security & Password */}
                <section
                  aria-labelledby="security-heading"
                  className="bg-white border border-amber-200 rounded-2xl p-6 shadow-xs"
                >
                  <div className="flex items-center gap-2.5 border-b border-amber-100 pb-4 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                      <KeyRound className="w-5 h-5" />
                    </div>
                    <h2 id="security-heading" className="text-base font-bold text-[#08172c]">
                      Change Password
                    </h2>
                  </div>

                  {passwordFeedback && (
                    <div
                      role="status"
                      className={`mb-4 p-3 rounded-xl border text-xs font-medium ${
                        passwordFeedback.type === 'success'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-rose-50 border-rose-200 text-rose-700'
                      }`}
                    >
                      {passwordFeedback.text}
                    </div>
                  )}

                  <form onSubmit={handleChangePassword} className="space-y-3.5">
                    <div className="p-3 rounded-xl bg-amber-50/40 border border-amber-100">
                      <label
                        htmlFor="current-password"
                        className="block text-xs font-semibold text-[#08172c] mb-1"
                      >
                        Current Password
                      </label>
                      <input
                        id="current-password"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Enter current password"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-amber-50/40 border border-amber-100">
                      <label
                        htmlFor="new-password"
                        className="block text-xs font-semibold text-[#08172c] mb-1"
                      >
                        New Password
                      </label>
                      <input
                        id="new-password"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="p-3 rounded-xl bg-amber-50/40 border border-amber-100">
                      <label
                        htmlFor="confirm-new-password"
                        className="block text-xs font-semibold text-[#08172c] mb-1"
                      >
                        Confirm New Password
                      </label>
                      <input
                        id="confirm-new-password"
                        type="password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
                      />
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        disabled={isUpdatingPassword}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#08172c] hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold transition cursor-pointer"
                      >
                        <KeyRound className="w-4 h-4" />
                        <span>{isUpdatingPassword ? 'Updating...' : 'Update Password'}</span>
                      </button>
                    </div>
                  </form>
                </section>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default ProfilePage;