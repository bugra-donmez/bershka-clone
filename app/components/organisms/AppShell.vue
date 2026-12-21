<template>
  <div>
    <AppHeader />
    <AccountPanel />
    <SearchOverlay />
    <MenuPanel />
    <MobilMenu />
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
