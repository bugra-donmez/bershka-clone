<template>
  <div>
    <AppHeader />
    <AccountPanel />
    <SearchOverlay />
    <MenuPanel />
    <CartAddedPanel />
    <DeletedToast />
    <FavoriteToast />

    <AppMain>
      <slot />
    </AppMain>

    <AppFooter />
  </div>
</template>
