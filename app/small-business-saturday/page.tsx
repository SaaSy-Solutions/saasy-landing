import type { Metadata } from 'next';
import { ogImage } from '../components/ogAssets';
import { campaignState } from '../../lib/small-business-saturday';
import { SmallBusinessSaturday } from './SmallBusinessSaturday';

const description = 'Hello SaaSy brings CRM, compliance, projects, and billing into one place for small business teams. Every plan starts with a 14-day Growth trial, no credit card up front.';

export const metadata: Metadata = {
  title: 'Small Business Saturday | Hello SaaSy',
  description,
  alternates: { canonical: 'https://hellosaasy.ai/small-business-saturday' },
  openGraph: {
    title: 'Small Business Saturday | Hello SaaSy',
    description,
    url: 'https://hellosaasy.ai/small-business-saturday',
    siteName: 'Hello SaaSy',
    type: 'website',
    images: [ogImage('pricing')],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Small Business Saturday | Hello SaaSy',
    description,
    images: [ogImage('pricing').url],
  },
};

export default function SmallBusinessSaturdayPage(): React.ReactElement {
  return <SmallBusinessSaturday initialState={campaignState(Date.now())} />;
}
