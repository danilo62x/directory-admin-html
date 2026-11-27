/* ===== Menu structure — ListaPanel (Diretório & Classificados) ===== */
(function (global) {
  global.MENU_SECTIONS = [
    {
      title: 'Menu',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: 'dashboard.html' },
      ],
    },
    {
      title: 'Diretório',
      items: [
        { label: 'Anúncios', icon: 'tag', href: 'anuncios.html' },
        { label: 'Categorias', icon: 'grid', href: 'categorias.html' },
        { label: 'Membros', icon: 'users', href: 'membros.html' },
        { label: 'Avaliações', icon: 'star', href: 'avaliacoes.html' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: 'profile.html' },
        { label: 'Configurações', icon: 'settings', href: 'settings.html' },
      ],
    },
  ];
})(window);
