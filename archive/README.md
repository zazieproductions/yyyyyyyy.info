# archive/ — Edition Snapshots

This folder stores dated full-page screenshots and HTML snapshots per edition.

Naming convention:

```
archive/
  2014-03-22-v0.1-geocities.png
  2015-11-14-v0.5-collage-overflow.png
  2015-11-14-v0.5-collage-overflow.html (snapshot of index.html at that date)
  2021-06-01-v1.0-nft-bridge.png
  2024-11-14-v1.2-brutalist-docs.html
```

How to create snapshot:

```bash
# Screenshot via playwright
npx playwright screenshot http://localhost:8000 archive/$(date +%F)-vX.Y.png --full-page

# HTML snapshot
cp index.html archive/$(date +%F)-vX.Y.html
```

Then pin to IPFS if possible and add CID to CHANGELOG.

Intentional accumulation — never delete old snapshots.
