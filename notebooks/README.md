# Notebooks

[`sim_atlas.py`](sim_atlas.py) is a [marimo](https://github.com/marimo-team/marimo) notebook over the
same data the dashboard uses: key numbers with filters, the 702-source bibliography by domain
(select a bar to list its sources), papers and companies by category, and confidence by section.

```bash
pip install "marimo>=0.24.1" altair pandas
marimo edit notebooks/sim_atlas.py   # or: marimo run notebooks/sim_atlas.py
```

Charts use the dashboard's Indigo Harbor palette, registered as an Altair theme.
