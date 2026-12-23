<template>
  <div class="min-h-screen flex flex-col bg-[#E3E6E6] dark:bg-slate-950 text-[#0F1111] dark:text-slate-100">
    <OrganismsAppHeader />
    <OrganismsSubNav />
    <main class="flex-1">
      <slot />
    </main>
    <OrganismsAppFooter />
    <OrganismsMiniCartDrawer />
    <OrganismsMobileMenuDrawer />
    <OrganismsLocationModal />
    <OrganismsQuickViewModal />
    <OrganismsLoginModal />
    <OrganismsAlexaDrawer />
    <OrganismsToastContainer />
  </div>
</template>
