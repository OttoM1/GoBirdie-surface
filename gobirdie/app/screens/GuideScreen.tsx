import { Redirect } from 'expo-router';

/** Legacy stack path — keep menu/deep links working inside tabs. */
export default function GuideScreenRedirect() {
  return <Redirect href="/guide" />;
}
