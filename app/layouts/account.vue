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
      <AccountShell>
        <slot />
      </AccountShell>
    </AppMain>

    <AppFooter />
  </div>
</template>
