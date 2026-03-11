1. Why did you reference Songs in the Playlist instead of embedding them?

Songs were referenced in the Playlist using ObjectId references instead of embedding the full song data because songs already exist as separate documents in the database.

Referencing provides several advantages:

Avoids data duplication: If a song appears in multiple playlists, we don't need to store the full song details multiple times.

Easy updates: If song information (like title or duration) changes, it only needs to be updated in one place.

Scalability: Playlists can contain many songs, and referencing keeps the playlist document smaller and more efficient.

For these reasons, referencing songs using their ObjectIds is a better design choice than embedding them.

2. Why did you reference the Artist in the Song model?

The Song model references the Artist model because one artist can have many songs. Using a reference creates a relationship between songs and artists without duplicating the artist data.

This approach provides several benefits:

Maintains normalization: Artist information is stored in one place.

Efficient querying: We can retrieve all songs by a specific artist easily.

Data consistency: If artist details change (for example the artist's genre or social links), the change automatically applies to all songs linked to that artist.

Therefore, referencing the Artist in the Song model helps maintain a clean and scalable database structure.
