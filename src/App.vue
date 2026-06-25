<template>
  <div id="app">
    <header>
      <h1>Homes & Beyond</h1>

      <!-- Search -->
      <input v-model="searchQuery" placeholder="Search by title or location..." />

      <!-- Sort -->
      <button @click="toggleSort">Sort by price: {{ sortOrder }}</button>

      <!-- Favourites Filter -->
      <button @click="toggleFavFilter">
        {{ showOnlyFavourites ? "Show All" : "Show Only Favourites"}}
      </button>

      <!-- Price Range Slider -->
      <div class="slider">
        <label>Max Price: R{{ maxPrice }}</label>
        <input
          type="range"
          min="0"
          :max="maxPropertyPrice"
          step="100"
          v-model="maxPrice"
        />
      </div>
    </header>

    <main>
      <!-- Transition group for animated card changes -->
      <transition-group name="fade" tag="div" class="grid">
        <PropertyCard
          v-for="prop in displayedProperties"
          :key="prop.id"
          :property="prop"
          :isFavourite="favourites.includes(prop.id)"
          @toggle-fav="toggleFavourite"
        />
      </transition-group>
    </main>
  </div>
</template>

<script>
import PropertyCard from "./components/PropertyCard.vue";
import properties from "./data/properties.js";

export default {
  name: "App",
  components: { PropertyCard },
  data() {
    return {
      properties,
      searchQuery: "",
      sortOrder: "Low → High",
      favourites: [],
      showOnlyFavourites: false,
      maxPrice: 0
    };
  },
  computed: {
    maxPropertyPrice () {
      return Math.max(...this.properties.map((p) => p.price));
    },
    filteredProperties() {
      return this.properties.filter(
        (p) =>
          (p.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            p.location.toLowerCase().includes(this.searchQuery.toLowerCase())) &&
          p.price <= this.maxPrice
      );
    },
    sortedProperties() {
      return [...this.filteredProperties].sort((a, b) =>
        this.sortOrder === "Low → High" ? a.price - b.price : b.price - a.price
      );
    },
    displayedProperties() {
      if (this.showOnlyFavourites) {
        return this.sortedProperties.filter((p) =>
          this.favourites.includes(p.id)
        );
      }
      return this.sortedProperties;
    }
  },
  methods: {
    toggleSort() {
      this.sortOrder =
       this.sortOrder === "Low → High" ? "High → Low" : "Low → High";
    },
    toggleFavourite(id) {
      if (this.favourites.includes(id)) {
        this.favourites = this.favourites.filter((fav) => fav !== id);
      } else {
        this.favourites.push(id);
      }
      localStorage.setItems("favourites", JSON.stringify(this.favourites));
    },
    toggleFavFilter() {
      this.showOnlyFavourites = !this.showOnlyFavourites;
    }
  },
  mounted() {
    const saved = localStorage.getItem("favourites");
    if (saved) {
      this.favourites = JSON.parse(saved);
    }
    this.maxPrice = this.maxPropertyPrice;
  }
};
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  padding: 20px;
}
header {
  margin-bottom: 20px;
}
header button {
  margin-left: 10px;
}
.slider {
  margin-top: 10px;
}
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

/* Transition styles */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>