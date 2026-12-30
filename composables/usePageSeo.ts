type PageSeo = {
  metaTitle?: string | null;
  title?: string | null;
  description?: string | null;
};

export function usePageSeo(page: Ref<PageSeo | null | undefined>) {
  const route = useRoute();
  const { globalConfig } = useAppConfig();
  const siteUrl = globalConfig.siteUrl.replace(/\/$/, '');

  const title = computed(() => {
    const value = page.value;
    return value?.metaTitle || value?.title || '';
  });
  const description = computed(() => page.value?.description || '');
  const canonical = computed(() => {
    const path = route.path.replace(/\/+$/, '') || '/';
    return `${siteUrl}${path}`;
  });

  useHead(() => ({
    title: title.value || undefined,
    link: [{ rel: 'canonical', href: canonical.value }],
  }));

  useSeoMeta({
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonical,
    ogType: 'website',
    twitterTitle: title,
    twitterDescription: description,
  });
}
