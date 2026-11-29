CMS.registerWidget('photo-location', createClass({
  getInitialState() {
    return { pending: false, message: '' };
  },

  componentWillUnmount() {
    this.unmounted = true;
  },

  locate() {
    if (!navigator.geolocation) {
      this.setState({ message: 'La posizione non è disponibile in questo browser.' });
      return;
    }

    this.setState({ pending: true, message: 'Ricerca della posizione…' });
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (this.unmounted) return;

        const coordinates = `${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}`;
        this.props.onChange(coordinates);
        this.setState({ pending: false, message: `Precisione stimata: ${Math.ceil(coords.accuracy)} m.` });
      },
      error => {
        if (this.unmounted) return;

        const message = error.code === 1
          ? 'Consenti l’accesso alla posizione nelle impostazioni del browser e riprova.'
          : 'Impossibile trovare la posizione. Riprova.';
        this.setState({ pending: false, message });
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  },

  clear() {
    this.props.onChange('');
    this.setState({ message: 'Coordinate rimosse.' });
  },

  render() {
    const { value, forID, classNameWrapper } = this.props;
    const { pending, message } = this.state;
    return h('div', { className: classNameWrapper },
      h('button', { id: forID, type: 'button', onClick: this.locate, disabled: pending },
        'Usa la posizione attuale'),
      value && h('div', {},
        h('span', {}, `${value.replace(',', ', ')} `),
        h('button', { type: 'button', onClick: this.clear, disabled: pending }, 'Rimuovi coordinate'),
      ),
      h('div', { role: 'status' }, message),
    );
  },
}));
