<template>
  <div>
    <AppHeader />
    <AccountPanel />
    <SearchOverlay />
    <MenuPanel />
    <CartAddedPanel />
    <UrunOnizlemePenceresi />
    <MiniSepet />
    <DeletedToast />
    <FavoriteToast />

    <AppMain>
      <slot />
    </AppMain>

    <AppFooter />
  </div>
</template>
