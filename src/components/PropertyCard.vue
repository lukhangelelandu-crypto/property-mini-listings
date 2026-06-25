<template>
    <div class="card" :class="{ unavailable: !property.available }">
        <img :src="property.image" :alt="property.title" />
        <div class="card-body">
            <h2>{{ property.title }}</h2>
            <p>{{ property.location }} • {{ property.type }}</p>
            <p class="price">R{{ property.price }}</p>
            <span v-if="!property.available" class="badge">Not Available</span>
            <button @click="$emit('toggle-fav', property.id)">
                {{ isFavourite ? "★ Bookmarked" : "☆ Bookmark" }}
            </button>
        </div>
    </div>
</template>

<script>
export default {
    name: "PropertyCard",
    props: {
        property: Object,
        isFavourite: Boolean
    }
};
</script>

<style scoped>
.card {
    border: 1px solid #ddd;
    border-radius: 8px;
    overflow: hidden;
    width: 300px;
    transition: transform 0.3s ease;
}
.card img {
    width: 300px;
    height: 200px;
    object-fit: cover;
    border-radius: 6px;
}
.card-body {
    padding: 10px;
}
.price {
    font-weight: bold;
    color: #2c3e50;
}
.badge {
    background: crimson;
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
}
button {
    margin-top: 8px;
    cursor: pointer;
}
.unavailable {
    filter: grayscale(100%);
    opacity: 0.7;
}
</style>