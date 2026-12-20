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
      <AuthFrame>
        <slot />
      </AuthFrame>
    </AppMain>

    <AppFooter />
  </div>
</template>
